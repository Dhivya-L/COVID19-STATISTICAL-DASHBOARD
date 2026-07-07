from flask import Flask, render_template, jsonify
from services import *

app = Flask(__name__)

@app.route('/')
def home():
    return render_template("index.html")

@app.route('/api/global')
def global_stats():
    return jsonify(get_global_data())

@app.route('/api/countries')
def countries():
    return jsonify(get_country_data())

@app.route('/api/history')
def history():
    return jsonify(get_history())

if __name__ == "__main__":
    app.run(debug=True)