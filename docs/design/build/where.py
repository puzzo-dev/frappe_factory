"""Where the generators write. raw/ holds the static markup; kit.py wires it and writes the finished boards."""
import os
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
RAW = os.path.join(HERE, 'raw', ''); BOARDS = os.path.normpath(os.path.join(HERE, '..', 'boards')) + os.sep
os.makedirs(RAW, exist_ok=True)
