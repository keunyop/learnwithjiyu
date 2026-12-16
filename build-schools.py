"""Refresh the public-school dropdown: python build-schools.py official-schools.csv."""
from collections import defaultdict
import csv
import json
from pathlib import Path
import re
import sys

BOARDS = {str(i).zfill(3) for i in range(35, 46)} | {"093"}
METRO_CITIES = {
    "Burnaby", "Coquitlam", "Delta", "Langley", "Maple Ridge", "New Westminster",
    "North Vancouver", "Pitt Meadows", "Port Coquitlam", "Port Moody", "Richmond",
    "Surrey", "Vancouver", "West Vancouver", "White Rock", "Bowen Island",
    "Anmore", "Belcarra", "Lions Bay", "Tsawwassen",
}
LEVELS = {"Elementary", "Middle School", "Elementary Jr. Secondary", "Elementary-Secondary"}

groups = defaultdict(dict)
with open(sys.argv[1], encoding="utf-8-sig", newline="") as source:
    for row in csv.DictReader(source):
        board, school, name = (row[x].strip() for x in ("DISTRICT_NUMBER", "MINCODE", "SCHOOL_NAME"))
        if board not in BOARDS or row["PUBLIC_OR_INDEPENDENT"] != "Public School":
            continue
        if board == "093" and row["PHYSICAL_ADDRESS_CITY"] not in METRO_CITIES:
            continue  # SD93 is province-wide; list only the Metro Vancouver sites.
        level = row["SCHOOL_EDUCATION_LEVEL"]
        if row["FACILITY_TYPE"] != "Standard School" or level not in LEVELS:
            continue
        if level == "Elementary" and re.search(r"\bsecondary\b", name, re.I):
            continue  # July 2026 CSV mislabels a number of secondary schools.
        if not name or not school.startswith(board) or not re.fullmatch(r"\d{8}", school):
            raise ValueError(f"Invalid school record: {school}")
        if school in groups[board]:
            raise ValueError(f"Duplicate school record: {school}")
        groups[board][school] = name
if set(groups) != BOARDS:
    raise ValueError("The source did not include all supported districts")
result = {board: sorted(groups[board].items(), key=lambda item: item[1].casefold()) for board in sorted(groups)}
header = """// Filtered Metro Vancouver school-name list from the BC Data Catalogue.
// Contains information licensed under the Open Government Licence – British Columbia.
// Source: https://catalogue.data.gov.bc.ca/dataset/bc-schools-k-12-with-francophone-indicators (July 2026)
"""
Path(__file__).with_name("schools.js").write_text(
    header + "window.JIYU_SCHOOLS = " + json.dumps(result, ensure_ascii=False, separators=(",", ":")) + ";\n",
    encoding="utf-8",
)
