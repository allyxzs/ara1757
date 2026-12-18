# ARA 1757 — Planificador de Esquí y Snowboard

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1757 logo">

> Nieve, viento y remontes convertidos en un día de bajadas.

## Qué hace

Planifica un día de esquí o snowboard por nivel (1–5), horas en la nieve, nieve fresca y viento. Una estación ficticia de 14 pistas trae dificultad, desnivel, longitud, tiempo de remonte, exposición y pisado; el plan nunca sube más de un escalón de dificultad, retira remontes expuestos con viento de parada, favorece polvo para avanzados y pista pisada para principiantes, y llena el día (menos una pausa caliente) con ciclos de subida y bajada, informando bajadas, desnivel, distancia y tiempo de remonte. El héroe dibuja el día como laderas de mapa de pistas.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (sin conexión, determinista)

```console
$ ./bin/ara1757 demo
ARA 1757 Ski and Snowboard Planner | runs=14 | vertical=6380 m | distance=44.1 km | lift_time=151 min
 1. run_powder_bowl              560 m · 3.4 km
 2. run_tree_line                460 m · 2.9 km
 3. run_mogul_field              340 m · 1.9 km
 4. run_couloir                  640 m · 2.6 km
 5. run_summit_link              700 m · 5.6 km
 6. run_icefall_edge             580 m · 3.0 km
 7. run_glacier_view             520 m · 4.2 km
 8. run_cruiser                  480 m · 5.0 km
 9. run_pine_ridge               420 m · 3.1 km
10. run_sunny_bowl               380 m · 2.4 km
11. run_wind_shelter             300 m · 2.2 km
12. run_forest_road              260 m · 2.8 km
13. run_meadow                   180 m · 1.6 km
14. run_powder_bowl              560 m · 3.4 km
note: note_helmet
note: note_patrol
```

## Cómo ejecutarlo

```console
./bin/ara1757 serve        # http://127.0.0.1:17570
./bin/ara1757 plan exemplo/snow.json
./bin/ara1757 grafico assets/grafico.svg
make check
```

Solo local: el servidor escucha en `127.0.0.1:17570`. Sin red, sin telemetría, sin dependencias — solo la biblioteca estándar de Node/TypeScript. La interfaz web es trilingüe completa (selector EN/PT/ES, preferencia guardada en el navegador, inglés por defecto).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1757","porta":17570}` · `GET /api/demo` · `POST /api/plan` con el JSON de ejemplo.

## Pruebas

`make check` ejecuta la suite de pruebas (incluida la cobertura trilingüe de UI/README), regenera el gráfico y lo compara byte a byte, y ejecuta la demo y el comando principal con el ejemplo incluido.

## Privacidad

Todo corre en tu máquina. Tus datos nunca salen de `127.0.0.1`; la única preferencia guardada es el idioma de la interfaz en localStorage.

## Límites honestos

La estación es ficticia y las condiciones son los números que escribes — sin pronóstico, sin boletín de avalanchas, sin datos de patrulla. Sigue siempre boletines oficiales, señalización y patrulla, usa casco y nunca cruces las cuerdas. Es ayuda de planificación, no consejo médico ni de seguridad.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
