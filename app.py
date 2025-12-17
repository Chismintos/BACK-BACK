"""
Aplicación Flask para visualizar panaderías en Ensenada.
Provee una API y una vista principal con mapa interactivo.
"""

import sqlite3
from flask import Flask, jsonify, render_template

app = Flask(__name__)


def get_db_connection():
    """Crea y retorna una conexión a la base de datos SQLite."""
    conn = sqlite3.connect("panaderias.db")
    conn.row_factory = sqlite3.Row
    return conn


@app.route("/")
def index():
    """Renderiza la página principal del mapa."""
    return render_template("index.html")


@app.route("/api/panaderias")
def get_panaderias():
    """Devuelve todas las panaderías registradas en formato JSON."""
    conn = get_db_connection()
    rows = conn.execute(
        """
        SELECT id, nombre, latitud, longitud
        FROM panaderias
        """
    ).fetchall()
    conn.close()

    return jsonify([dict(row) for row in rows])


if __name__ == "__main__":
    app.run(debug=True)
