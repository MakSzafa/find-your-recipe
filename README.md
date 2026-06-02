# Recipe Picker & Shopping List

A simple web application for browsing recipes, randomly selecting meals, and generating a consolidated shopping list.

Built with **HTML**, **CSS**, and **Vanilla JavaScript** without any backend or database. Recipe data is stored in a JSON file, making the application lightweight and easy to maintain.

## Features

### Recipe Management

* Browse all available recipes
* Search recipes by name or category
* View ingredients and preparation steps
* Optional external recipe source URL

### Shopping List Generator

* Select recipes by clicking on recipe cards
* Generate a shopping list for selected recipes

### User Interface

* Responsive card-based layout
* Visual indication of selected recipes
* Expandable recipe details
* Simple and clean design

---

## Project Structure

```text
find-your-recipe/
│
├── index.html
├── style.css
├── app.js
├── recipes.json
├── favicon.ico
├── logo.png
└── README.md
```

---

## Recipe Data Format

Recipes are stored in `recipes.json`.

Example:

```json
[
  {
    "id": 1,
    "name": "Spaghetti Carbonara",
    "category": "Dinner",
    "url": "https://example.com/carbonara",
    "ingredients": [
        { "name": "Spaghetti", "amount": "250 g" },
        { "name": "Bacon", "amount": "150 g" },
        { "name": "Eggs", "amount": "3" },
    ],
    "steps": [
      "Cook the pasta.",
      "Fry the bacon.",
      "Combine all ingredients."
    ]
  }
]
```

### Fields

| Field       | Description                        |
| ----------- | ---------------------------------- |
| id          | Unique recipe identifier           |
| name        | Recipe name                        |
| category    | Recipe category                    |
| url         | Optional external recipe URL       |
| ingredients | List of ingredients and quantities |
| steps       | Preparation instructions           |


---

## Technologies

* HTML5
* CSS3
* Vanilla JavaScript (ES6+)
* JSON

---

## License

This project is available for personal and educational use.
