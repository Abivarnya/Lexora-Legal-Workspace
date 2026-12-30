"""Small reproducible multinomial Naive Bayes clause-topic model."""
import json
import math
import re
from collections import Counter
from pathlib import Path

ROOT=Path(__file__).parent

def tokens(text):
    return re.findall(r"[a-z]{3,}",text.lower())

def train(rows):
    counts={}
    docs=Counter()
    vocab=set()
    for label,text in rows:
        t=tokens(text)
        counts.setdefault(label,Counter()).update(t)
        docs[label]+=1
        vocab.update(t)
    return {"counts":{k:dict(v) for k,v in counts.items()},"docs":dict(docs),"vocab":sorted(vocab)}

def predict(model,text):
    vocab=set(model["vocab"])
    words=[t for t in tokens(text) if t in vocab]
    if not words: return None,0.0
    scores={}
    total=sum(model["docs"].values())
    for label,counts in model["counts"].items():
        denominator=sum(counts.values())+len(vocab)
        scores[label]=math.log(model["docs"][label]/total)+sum(math.log((counts.get(w,0)+1)/denominator) for w in words)
    peak=max(scores.values())
    weights={k:math.exp(v-peak) for k,v in scores.items()}
    label=max(weights,key=weights.get)
    return label,weights[label]/sum(weights.values())

TRAIN={
"Liability":["Supplier is liable for damages without limitation","The indemnity covers third party claims and losses","Liability is capped at the fees paid","Neither party owes consequential damages","The indemnifying party covers legal costs","Damages for breach are limited to direct losses"],
"Payment":["Invoices are payable within thirty days","The client shall pay monthly fees","Payment is due upon receipt of invoice","Fees are billed in advance","Overdue invoices accrue interest","The purchase price is payable in installments"],
"Termination":["Either party may terminate on written notice","The agreement ends after the notice period","Termination for breach requires a cure period","Cancellation takes effect at month end","The contract renews unless terminated","On termination the parties return materials"],
"Confidentiality":["Recipients must keep confidential information secret","Disclosure of confidential information is restricted","The duty of confidentiality lasts two years","Information may only be disclosed to employees","Public information is excluded from secrecy duties","The recipient must protect proprietary information"],
"Intellectual property":["Copyright in deliverables transfers to client","The creator retains ownership of background intellectual property","The license permits use of the software","All inventions remain the property of the inventor","The client receives a limited license","Ownership of work product passes on payment"],
"Data protection":["Personal data is processed on controller instructions","The processor must assist with data subject requests","Personal information is retained only as necessary","The parties agree to data protection obligations","The controller determines the purposes of processing","Personal data must be deleted after processing"],
"Governing law":["The laws of England govern this agreement","The courts of Dubai have jurisdiction","Disputes shall be resolved by arbitration","This agreement is governed by federal law","The parties submit to exclusive jurisdiction","The governing law is specified in the schedule"]
}
TEST={
"Liability":["Damages are limited to direct losses","The supplier indemnifies the client against claims"],
"Payment":["The client pays fees within 45 days","Invoices are due on receipt"],
"Termination":["Either party can cancel with notice","A breach may trigger termination"],
"Confidentiality":["The recipient must keep information confidential","Public disclosures are excluded from confidentiality duties"],
"Intellectual property":["Copyright ownership passes to the client","The software license is limited to internal use"],
"Data protection":["The processor deletes personal data after use","The controller handles data subject requests"],
"Governing law":["The courts have exclusive jurisdiction","This agreement is governed by local law"]
}

def build():
    train_rows=[(k,s) for k,ss in TRAIN.items() for s in ss]
    test_rows=[(k,s) for k,ss in TEST.items() for s in ss]
    model=train(train_rows)
    results=[]
    for label,text in test_rows:
        predicted,confidence=predict(model,text)
        results.append(dict(expected=label,predicted=predicted,confidence=round(confidence,4),correct=predicted==label))
    report=dict(model="Multinomial Naive Bayes",task="Seven-class clause topic classification",training_examples=len(train_rows),test_examples=len(test_rows),accuracy=sum(r["correct"] for r in results)/len(results),results=results,limitations="Small synthetic examples written for this demo. No independent legal validation; confidence is uncalibrated.")
    (ROOT/"topic-model.json").write_text(json.dumps(model),encoding="utf-8")
    (ROOT/"evaluation.json").write_text(json.dumps(report,indent=2),encoding="utf-8")
    print(json.dumps({k:v for k,v in report.items() if k!="results"},indent=2))

if __name__=="__main__": build()
