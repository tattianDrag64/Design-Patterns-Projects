# Design Patterns Projects

Колекция от TypeScript проекти, демонстриращи класически обектно-ориентирани шаблони за проектиране (Design Patterns).

---

## Технологии

- **TypeScript** 5.x
- **Node.js**
- **ts-node** — директно изпълнение на `.ts` файлове без предварителна компилация

---

## Стартиране

```bash
npm install
```

### IceCreamShop

```bash
cd IceCreamShop
npx ts-node main.ts
```

### Exam

```bash
cd Exam
npx ts-node main.ts
```

---

## Проекти

### 1. IceCreamShop — Сладоледена къща

Симулация на магазин за сладолед, илюстрираща три шаблона едновременно.

**Използвани шаблони:**

| Шаблон | Приложение |
|---|---|
| **Singleton** | `IceCreamShop` — само един магазин съществува в системата |
| **Factory** | `IceCreamFactory` — създава вкусове (ванилия, шоколад, ягода) |
| **Decorator** | `ChocolateGlazeDecorator`, `ChocolateSticksDecorator` — добавят топинги към поръчката |

**Структура:**
```
IceCreamShop/
├── interfaces/       # IceCream интерфейс
├── flavors/          # Factory + конкретни вкусове
├── topings/          # Decorator топинги
├── shop/             # Singleton магазин
├── types/            # Flavor и Topping типове
└── main.ts           # Примерни поръчки
```

**Пример:**
```
Поръчка: Шоколадов сладолед + Шоколадова глазура + Шоколадови пръчици
Цена: 5.50 лв.
```

---

### 2. Exam — Ден на контролното

Симулация на изпит в университет с различни типове студенти, стратегии за пристигане и свръхсили.

**Използвани шаблони:**

| Шаблон | Приложение |
|---|---|
| **Singleton** | `University` — един университет в системата |
| **Factory** | `TaskFactory` — генерира задачи (лесна, забавна, неразбираема) спрямо типа студент |
| **Decorator** | `HyperFocus`, `Speedwriting`, `Telepathy` — обгръщат студент и усилват резултата му |
| **Strategy** | `RunningJumping`, `Teleportation`, `SleepingOnBus` — различни начини за пристигане |

**Структура:**
```
Exam/
├── interfaces/       # IStudent, ITask, IArrivalStrategy
├── students/         # Student базов клас + Prodigy, FitnessManiac, LuckyOne
├── strategies/       # Стратегии за пристигане
├── superpowers/      # Decorator свръхсили
├── tasks/            # Factory + типове задачи
├── types/            # StudentType и TaskType
├── university/       # Singleton университет
└── main.ts           # Примерен изпит
```

---

## Шаблони — кратко обяснение

**Singleton** — гарантира, че клас има точно един обект и осигурява глобална точка за достъп до него.

**Factory** — делегира създаването на обекти на специализиран клас, скривайки логиката на инстанциране.

**Decorator** — динамично добавя поведение към обект, без да променя класа му.

**Strategy** — дефинира семейство от алгоритми, капсулира ги и ги прави взаимозаменяеми.
