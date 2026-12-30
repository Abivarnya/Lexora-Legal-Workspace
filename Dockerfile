FROM python:3.12-slim
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends tesseract-ocr && rm -rf /var/lib/apt/lists/*
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY server.py train_model.py topic-model.json ./
COPY static ./static
ENV HOST=0.0.0.0 PORT=8765
EXPOSE 8765
CMD ["python","server.py"]
