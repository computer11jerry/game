# Chatbot Training Data Generator

This repository contains a small Python utility that builds structured
training data entries for a chatbot. The provided example focuses on an
“Admission Requirements” response, but the script makes it easy to extend
with additional entries as needed.

## Usage

```bash
python generate_training_data.py            # prints JSON to stdout
python generate_training_data.py -o data.json
python generate_training_data.py -o data.json --minify
```

The generated JSON looks like:

```json
{
  "requirements": {
    "keywords": ["requirement", "need", "..."],
    "response": "<div class=\\"info-section\\">...</div>"
  }
}
```

To add more entries, edit `build_default_entries` inside
`generate_training_data.py`.