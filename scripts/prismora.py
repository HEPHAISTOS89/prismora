#!/usr/bin/env python3
"""Run with Python 3.11+; uses only the standard library."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'src'))
from prismora.cli import main
raise SystemExit(main())
