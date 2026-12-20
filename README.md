# Cache

Cache is an app for keeping track of your spending. Write down what you paid for, how much it cost and when. You can also add a photo of the receipt. At the end of the month you see where your money went, category by category.

## Screenshots

| Light mode                                 | Dark mode                                |
| ------------------------------------------ | ---------------------------------------- |
| ![Home in light mode](docs/home-light.jpg) | ![Home in dark mode](docs/home-dark.jpg) |

| Expenses                               | Summary                              | Profile                              |
| -------------------------------------- | ------------------------------------ | ------------------------------------ |
| ![Expenses tab](docs/tab-expenses.jpg) | ![Summary tab](docs/tab-summary.jpg) | ![Profile tab](docs/tab-profile.jpg) |

## Run the project

Requires Expo Go on SDK 58.

```bash
npm install
npx expo start
```

## Expense form

| Field    | Input             | Keyboard                      | Rule                                                                |
| -------- | ----------------- | ----------------------------- | ------------------------------------------------------------------- |
| Title    | text              | default, capital first letter | 1 to 60 characters, spaces at the ends do not count                 |
| Date     | text (YYYY-MM-DD) | numbers and punctuation       | a real calendar date, not in the future; today by default           |
| Amount   | number            | decimal pad                   | greater than 0, at most two decimals; comma or dot                  |
| Category | choice of 7 chips | none                          | exactly one of Food, Transport, Bills, Shopping, Health, Fun, Other |
| Note     | switch, then text | default, capital first letter | optional, up to 200 characters                                      |

## State

| State                     | What it is                  | Used by                           | Where  |
| ------------------------- | --------------------------- | --------------------------------- | ------ |
| expenses                  | all expenses                | list, details, edit form, summary | global |
| status                    | loading, error or ready     | list, details, edit form          | global |
| currency                  | BAM, EUR or USD label       | profile, every amount             | global |
| filter, sort, layout      | how the list is shown       | list                              | local  |
| refreshing                | pull-to-refresh spinner     | list                              | local  |
| values, submitted, saving | what is typed in the form   | expense form                      | local  |
| month                     | month picked on the summary | summary                           | local  |

A selector that returns a new object, like `(s) => ({ expenses: s.expenses, status: s.status })`, creates a different object on every call, so the store thinks something changed, renders again and loops forever. Select one value per selector, or wrap the selector in `useShallow`.

## Saved on the device

Saved:

- **expenses**: everything the user added, edited or deleted
- **currency**: the label picked on the Profile tab
- **last category**: the form starts with the category you used last time

Not saved:

| State                             | Why not                                                 |
| --------------------------------- | ------------------------------------------------------- |
| hydrated                          | a loading flag, only true or false while the app starts |
| totals, summary bars, list by day | derived, calculated from the expenses on every render   |
| filter, sort, layout              | only for the list screen; a fresh start is fine         |
| month on the summary              | only for one screen; it starts at the newest month      |
| form values, submitted, saving    | an unsaved draft; Cancel should throw it away           |

## Features

- [x] See your expenses in a list (sample expenses on the first start)
- [x] See expenses grouped by day, with a total for each day
- [x] Quick totals above the list: number of expenses, total spent and top category
- [x] Light and dark mode that follows your phone's setting
- [x] Layout that fits small phones, large phones and tablets
- [x] Show only one category, and sort by newest or highest amount
- [x] Tap an expense to see all its details
- [x] A friendly page for wrong links, and details that open straight from a link
- [x] Three tabs: Expenses, Summary and Profile
- [x] See a monthly summary by category, and move between months
- [x] Add and edit expenses, with checks on the form
- [x] Long press an expense to delete it, with a confirmation first
- [x] Every change shows up on every screen right away (one shared store)
- [x] Data saved on the device, so expenses are still there after the app is closed
- [x] Reset to the sample expenses from the Profile tab
- [x] Pick a currency (BAM, EUR or USD) and see it next to every amount
- [x] The form picks the category you used last
- [ ] Log in and sign up with email and password
- [ ] Attach a receipt photo from the camera or gallery
- [ ] Save expenses online so they follow your account
