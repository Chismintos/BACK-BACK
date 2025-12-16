from flask import Flask, jsonify, render_template
import sqlite3

app = Flask(__name__)

def get_db_connection():
    conn = sqlite3.connect("panaderias.db")
    conn.row_factory = sqlite3.Row
    return conn

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/panaderias")
def get_panaderias():
    conn = get_db_connection()
    rows = conn.execute("""
        SELECT id, nombre, latitud, longitud
        FROM panaderias
    """).fetchall()
    conn.close()

    return jsonify([dict(row) for row in rows])

if __name__ == "__main__":
    app.run(debug=True)
