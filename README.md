
# 🧩 TÍTULO DEL DESIGN DOC

**Link:** [Link a este design doc](#)  
**Author(s):** Charlie L  
**Status:** _[Draft | Ready for review | In Review | Reviewed]_  
**Última actualización:** YYYY-MM-DD  

---

## 📑 Contenido

- [🧩 TÍTULO DEL DESIGN DOC](#-título-del-design-doc)
  - [📑 Contenido](#-contenido)
  - [🎯 Objetivo](#-objetivo)
  - [✅ Goals](#-goals)
  - [🚫 Non-Goals](#-non-goals)
  - [🧠 Background](#-background)
  - [🧩 Overview](#-overview)
  - [🧱 Detailed Design](#-detailed-design)
    - [💡 Solución 1](#-solución-1)
      - [Frontend](#frontend)
      - [Backend](#backend)
    - [💡 Solución 2](#-solución-2)
      - [Frontend](#frontend-1)
      - [Backend](#backend-1)
  - [⚖️ Consideraciones](#️-consideraciones)
  - [📊 Métricas](#-métricas)
  - [🔗 Links](#-links)
- [Mapa Interactivo de Panaderías](#mapa-interactivo-de-panaderías)
  - [Contenido](#contenido)
- [Link de la pagina en Pythonanywhere](#link-de-la-pagina-en-pythonanywhere)
  - [Objetivo](#objetivo)
  - [Goals](#goals)
  - [Non-Goals](#non-goals)
  - [Background](#background)
  - [Overview](#overview)
  - [Requisitos](#requisitos)
  - [Uso](#uso)
  - [Estructura del Proyecto](#estructura-del-proyecto)
  - [Funcionalidades](#funcionalidades)
  - [Endpoints](#endpoints)
  - [Imágenes](#imágenes)

---

## 🎯 Objetivo

**¿Qué y por qué estamos haciendo esto?**  
Incluye aquí el propósito del proyecto y su relevancia.  
Agrega el contexto suficiente para quienes no están familiarizados con el proyecto.

> 💡 Mantenlo corto. Elabora más en las secciones de *Background*, *Overview* y *Detailed Design*.
> 
> Añade capturas de pantalla o maquetas (mocks) si es necesario.

---

## ✅ Goals

- Goal 1  
- Goal 2  
- Goal 3  

---

## 🚫 Non-Goals

- Non-Goal 1  
- Non-Goal 2  

---

## 🧠 Background

¿Cuál es el contexto de este proyecto?  
Incluye aquí recursos o referencias relevantes (por ejemplo, otros design docs, issues, documentación previa).  

> No escribas acerca de tu diseño o requerimientos aquí; enfócate en el contexto general.

---

## 🧩 Overview

Presenta una visión general y de alto nivel de tu propuesta.  
Esta sección debería ser entendible incluso para miembros nuevos del equipo.  

> Los detalles técnicos se desarrollan en la siguiente sección (*Detailed Design*).

---

## 🧱 Detailed Design

Describe los cambios principales y cómo se implementarán.

Puedes incluir diagramas si es necesario (por ejemplo, usando [Excalidraw](https://excalidraw.com)).  

Cubre los siguientes puntos:

- ¿Cuáles son las nuevas funciones que se van a escribir?  
- ¿Por qué se necesitan nuevos componentes?  
- ¿Hay código que pueda ser reutilizable?  

> No es necesario detallar minuciosamente la implementación.

---

### 💡 Solución 1

#### Frontend

Describe los cambios o componentes del frontend aquí.  

#### Backend

Describe los cambios o componentes del backend aquí.  

---

### 💡 Solución 2

#### Frontend

Describe los cambios o componentes del frontend aquí.  

#### Backend

Describe los cambios o componentes del backend aquí.  

---

## ⚖️ Consideraciones

Lista aquí preocupaciones, *trade-offs* y posibles *tech debts*.  
Incluye riesgos o impactos esperados.

---

## 📊 Métricas

¿Qué información necesitas recolectar para validar antes de lanzar este feature?

Ejemplo:
- Tiempo de carga promedio  
- Tasa de error  
- Satisfacción del usuario  

---

## 🔗 Links

- [Un link](#)
- [Otro link](#)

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

