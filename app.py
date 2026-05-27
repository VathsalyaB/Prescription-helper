from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import pytesseract
from PIL import Image
import os
import pytesseract
pytesseract.pytesseract.tesseract_cmd = "C:\\Program Files\\Tesseract-OCR\\tesseract.exe"


app = Flask(__name__)
CORS(app)  # Allows cross-origin access for frontend

UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route("/")
def index():
    return render_template("index.html")

@app.route('/upload', methods=['POST'])
def upload():
    if 'image' not in request.files:
        return jsonify({'success': False, 'error': 'No image uploaded'})

    image_file = request.files['image']
    print("File received:", image_file.filename)


    image_path = os.path.join(UPLOAD_FOLDER, image_file.filename)
    image_file.save(image_path)

    try:
        text = pytesseract.image_to_string(Image.open(image_path))
        print("Extracted text:", text)
        simplified = simplify_text(text)
        print("Simplified text:", simplified)
        return jsonify({'success': True, 'summary': simplified})
    
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

def simplify_text(raw_text):
    # Simple mock: replace medical terms with plain ones (real NLP later)
    replacements = {
        "paracetamol": "fever medicine",
        "bd": "twice a day",
        "tds": "three times a day",
        "po": "by mouth",
    }

    simplified = raw_text.lower()
    for term, replacement in replacements.items():
        simplified = simplified.replace(term, replacement)

    return simplified.strip()

if __name__ == '__main__':
    app.run(port = 5000, debug=True)
