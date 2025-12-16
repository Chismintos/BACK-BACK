# Mapa Interactivo de Panaderías

**Author(s):** Cristian Yahir Garcia Hernandez

**Status:** Review  

**Última actualización:** 15/12/25



## Contenido
..

---

# Link de la pagina en Pythonanywhere 
...



## Objetivo
Desarrollar una aplicación web sencilla que permita visualizar en un mapa interactivo las panaderías ubicadas en el municipio de Ensenada, Baja California, utilizando datos reales de establecimientos económicos y haciendo uso de APIs de mapas.
El objetivo principal es demostrar la integración de datos geográficos con una API externa, así como la correcta organización y consumo de información mediante un backend ligero, manteniendo un alcance concreto y escalable.



## Goals
- Mostrar en un mapa interactivo todas las panaderías registradas en el municipio de Ensenada, Baja California.  
- Facilitar la visualización de la distribución geográfica de estos establecimientos mediante el uso de una API de mapas (Google Maps o Leaflet).  
- Permitir al usuario obtener información básica al hacer clic en un marcador (nombre, razón social, teléfono, fecha de alta).  
- Ofrecer una base sólida para futuras expansiones, como filtros por zonas, análisis de saturación o rutas entre panaderías.



## Non-Goals
- No se busca implementar un sistema de registro o edición de datos de los establecimientos.  
- No se incluirá autenticación de usuarios ni panel de administración.  
- No se analizarán todos los giros económicos del estado, solo el giro de **panaderías** en **Ensenada**.  
- No se pretende hacer análisis estadísticos avanzados ni conexión a una base de datos en tiempo real (se usará un archivo local CSV o JSON).  


## Background
La base de datos original contiene información de miles de establecimientos económicos en el estado de Baja California, con datos de ubicación, actividad económica, contacto y otros atributos.  
Dado el gran volumen de información, se decidió concentrar el proyecto en una sola ciudad (**Ensenada**) y en un solo giro económico (**panaderías**) para simplificar el análisis y demostrar la utilidad de las APIs de mapas.  

El proyecto servirá como ejemplo práctico para visualizar datos geográficos, mostrar información de negocios en un entorno web, y aplicar principios de normalización y limpieza de datos en una fuente real.  


## Overview
El proyecto consiste en una aplicación web sencilla que muestra un mapa de Ensenada con marcadores que representan panaderías locales.  
Los datos se obtendrán de un archivo preprocesado (`panaderias.json` o `.csv`) generado a partir de la base de datos original.  
Cada marcador desplegará una ventana de información con datos relevantes del negocio (nombre, razón social, teléfono, fecha de alta).  

La aplicación se desarrollará usando **HTML, CSS y JavaScript**, integrando la **Google Maps API** (o **Leaflet/OpenStreetMap** como alternativa).  
Su diseño será limpio, visual e intuitivo, pensado para demostrar cómo integrar datos reales con una API externa, manteniendo un alcance limitado pero con potencial de expansión hacia análisis de competencia o visualizaciones más avanzadas.

---

## Requisitos
Para ejecutar y comprender este proyecto es necesario contar con el siguiente entorno:

- **Python 3.7 o superior**
- **Flask 3.0.0**

## Uso

## Estructura del Proyecto

## Funcionalidades

## Endpoints

##  Imágenes
