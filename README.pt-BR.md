# ARA 1757 — Planejador de Esqui e Snowboard

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1757 logo">

> Neve, vento e teleféricos virando um dia de descidas.

## O que faz

Planeja um dia de esqui ou snowboard por nível (1–5), horas na neve, neve fresca e vento. Uma estação fictícia de 14 pistas traz dificuldade, desnível, comprimento, tempo de teleférico, exposição e preparo; o plano nunca sobe mais de um degrau de dificuldade, remove teleféricos expostos em vento de parada, favorece powder para avançados e pista preparada para iniciantes, e preenche o dia (menos uma pausa quente) com ciclos de subida e descida, reportando descidas, desnível, distância e tempo de teleférico. O herói desenha o dia como encostas de mapa de pistas.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (offline, determinística)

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

## Como rodar

```console
./bin/ara1757 serve        # http://127.0.0.1:17570
./bin/ara1757 plan exemplo/snow.json
./bin/ara1757 grafico assets/grafico.svg
make check
```

Só local: o servidor escuta em `127.0.0.1:17570`. Sem rede, sem telemetria, sem dependências — só a biblioteca padrão de Node/TypeScript. A interface web é trilíngue completa (seletor EN/PT/ES, preferência salva no navegador, inglês padrão).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1757","porta":17570}` · `GET /api/demo` · `POST /api/plan` com o JSON de exemplo.

## Testes

`make check` roda a suíte de testes (incluindo cobertura trilíngue de UI/READMEs), regenera o gráfico e confere byte a byte, e roda a demo e o comando principal no exemplo incluído.

## Privacidade

Tudo roda na sua máquina. Seus dados nunca saem de `127.0.0.1`; a única preferência guardada é o idioma da interface no localStorage.

## Limites honestos

A estação é fictícia e as condições são os números que você digita — sem previsão, sem boletim de avalanche, sem dados da patrulha. Siga sempre boletins oficiais, sinalização e patrulha, use capacete e nunca passe das cordas. É ajuda de planejamento, não orientação médica nem de segurança.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
