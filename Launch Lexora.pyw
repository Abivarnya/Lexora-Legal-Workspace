import socket
import threading
import os
import tkinter as tk
from tkinter import ttk
from http.server import ThreadingHTTPServer
from server import Handler, gemini


def main():
    root = tk.Tk()
    root.title('Lexora launcher')
    root.geometry('540x490')
    frame = ttk.Frame(root, padding=22)
    frame.pack(fill='both', expand=True)
    ttk.Label(frame, text='Lexora Legal Workspace', font=('Segoe UI', 16)).pack(anchor='w')
    try:
        server = ThreadingHTTPServer(('0.0.0.0', 8765), Handler)
    except OSError as exc:
        ttk.Label(frame, text=f'Could not start on port 8765. {exc}', wraplength=420).pack(anchor='w', pady=12)
        root.mainloop()
        return
    threading.Thread(target=server.serve_forever, daemon=True).start()
    ttk.Label(frame, text='Running. Keep this window open.').pack(anchor='w', pady=(8, 12))
    try:
        addresses = sorted(set(socket.gethostbyname_ex(socket.gethostname())[2]))
    except OSError:
        addresses = []
    ttk.Label(frame, text='On this computer').pack(anchor='w')
    local = tk.StringVar(value='http://127.0.0.1:8765')
    ttk.Entry(frame, textvariable=local, state='readonly', width=48).pack(anchor='w')
    ttk.Label(frame, text='On another device on the same network').pack(anchor='w', pady=(10, 0))
    for address in addresses:
        if not address.startswith('127.'):
            entry = ttk.Entry(frame, width=48)
            entry.insert(0, f'http://{address}:8765')
            entry.configure(state='readonly')
            entry.pack(anchor='w')

    ttk.Separator(frame).pack(fill='x', pady=14)
    ttk.Label(frame, text='Connect Gemini (optional)', font=('Segoe UI', 11)).pack(anchor='w')
    ttk.Label(frame, text='Enter your Google AI Studio API key on this computer.').pack(anchor='w')
    key = tk.StringVar()
    key_entry = ttk.Entry(frame, textvariable=key, show='*', width=48)
    key_entry.pack(anchor='w', pady=5)
    ttk.Label(frame, text='Model').pack(anchor='w')
    model_name = tk.StringVar(value=os.environ.get('GEMINI_MODEL', 'gemini-3.1-flash-lite'))
    ttk.Entry(frame, textvariable=model_name, width=48).pack(anchor='w', pady=5)
    status = tk.StringVar(value='Gemini is configured.' if os.environ.get('GEMINI_API_KEY') else 'Gemini is not connected.')
    def connect():
        value = key.get().strip()
        if not value:
            status.set('Enter an API key first.')
            return
        model = model_name.get().strip()
        if not model:
            status.set('Enter a model name first.')
            return
        connect_button.configure(state='disabled')
        status.set('Checking with Google…')
        def check():
            try:
                gemini('Reply with OK.', api_key=value, model=model)
                outcome = 'Connected and generation tested. Refresh Lexora and enable Use Gemini.'
                ok = True
            except ValueError as exc:
                outcome = str(exc)
                ok = False
            except Exception:
                outcome = 'Could not connect. Check your connection and model.'
                ok = False
            def finish():
                if ok:
                    os.environ['GEMINI_API_KEY'] = value
                    os.environ['GEMINI_MODEL'] = model
                    key.set('')
                status.set(outcome)
                connect_button.configure(state='normal')
            root.after(0, finish)
        threading.Thread(target=check, daemon=True).start()
    connect_button = ttk.Button(frame, text='Connect Gemini', command=connect)
    connect_button.pack(anchor='w')
    ttk.Label(frame, textvariable=status, wraplength=460).pack(anchor='w', pady=4)
    ttk.Label(frame, text='The key is kept only while this launcher is open.').pack(anchor='w')

    def close():
        server.shutdown()
        server.server_close()
        root.destroy()

    root.protocol('WM_DELETE_WINDOW', close)
    root.mainloop()


if __name__ == '__main__':
    main()
