# Asynchronous DeGroot Model

Эксперименты со сходимостью асинхронной динамики Де Гроота на конечных графах.

- [Отчёт о производственной практике «Асинхронная динамика Де Гроота» (PDF)](report/degroot.pdf) · [Исходник LaTeX](report/degroot.tex)
- [Исходный Colab-ноутбук](notebooks/degroot_colab.ipynb)
- [Отчёт о новых экспериментах](results/report.md)
- [Новый Python-ноутбук](notebooks/convergence_experiments.ipynb) · [Colab](https://colab.research.google.com/github/timrin06/asynchronous-de-groot/blob/main/notebooks/convergence_experiments.ipynb)
- [Код воспроизводимой опубликованной серии](experiments/convergence.mjs)
- [Сводные данные](results/summary.csv) · [1700 индивидуальных запусков](results/trials.csv) · [матрицы и seeds](results/configuration.json)

## Распределение работы

| Участник | Направление | Число серий |
|---|---|---:|
| [Остап](%D0%9E%D1%81%D1%82%D0%B0%D0%BF/README.md) | Полный граф и звезда | 2 |
| [Миша](%D0%9C%D0%B8%D1%88%D0%B0/README.md) | Путь и влияние его длины | 4 |
| [Тимур](%D0%A2%D0%B8%D0%BC%D1%83%D1%80/README.md) | Цикл и двумерная решётка | 5 |
| [Артём](%D0%90%D1%80%D1%82%D1%91%D0%BC/README.md) | Гантель и две клики со слабым мостом | 6 |

В каждой папке — описание своей группы графов, результаты моделирования, траектории и скрипт воспроизведения. Общая методика и сравнительный отчёт остаются в корне и в `results/`.

## Графы

![Graph topologies](results/graphs.svg)

При фиксированном начальном профиле, симметричной P и допуске 0.01 ранжирование по среднему времени:
 
| Граф | γ | Среднее τ |
|---|---:|---:|
| complete | 1.06667 | 6.50 |
| grid | 0.16992 | 29.48 |
| cycle | 0.07612 | 63.58 |
| star | 0.06667 | 79.28 |
| path | 0.01921 | 251.39 |
| barbell | 0.01737 | 271.96 |
| weak_bridge | 0.00599 | 770.62 |

![Mean consensus time](results/comparison.svg)
![Sample trajectories](results/trajectories.svg)
![Size and bridge](results/sweeps.svg)

Связь со спектральным зазором и ограничения численного опыта объяснены в [отчёте](results/report.md). Все 1700 запусков достигли допуска до горизонта 2500.

## Воспроизведение

```bash
node experiments/convergence.mjs
```

Нет внешних зависимостей для опубликованной серии. Python-ноутбук позволяет повторить исследование с независимым генератором и построить собственные графики.
