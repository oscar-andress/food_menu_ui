#!/usr/bin/env bash
# PreToolUse hook: pide aprobación explícita antes de git commit, git push o gh pr create/merge.
# Lee el JSON del tool call por stdin; si no matchea, no imprime nada (deja seguir normal).
# Admite opciones globales de git antes del subcomando, ej. "git -C otra_carpeta push".
python3 -c '
import json, re, sys
cmd = json.load(sys.stdin).get("tool_input", {}).get("command", "")
value = r"(?:\"[^\"]*\"|\x27[^\x27]*\x27|\S+)"
git_options = r"(?:\s+(?:-[Cc]\s+" + value + r"|-\S+))*"
if re.search(r"\bgit" + git_options + r"\s+(?:commit|push)\b", cmd) or re.search(r"\bgh\s+pr\s+(?:create|merge)\b", cmd):
    print(json.dumps({"hookSpecificOutput": {
        "hookEventName": "PreToolUse",
        "permissionDecision": "ask",
        "permissionDecisionReason": "Este proyecto exige tu aprobacion explicita antes de git commit, git push o gh pr create/merge."
    }}))
'
