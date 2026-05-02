# shadcn/ui Rules

## Component Strategy

Use shadcn/ui as the component source system. Compose existing primitives before creating custom markup.

Expected primitives:

- `Button`
- `Card`
- `Sidebar`
- `Tabs`
- `Table`
- `Chart`
- `Progress`
- `Badge`
- `Tooltip`
- `Dialog`
- `Sheet`
- `Alert`
- `Empty`
- `Skeleton`
- `Separator`
- `ToggleGroup`
- `Slider`
- `Input`
- `Select`
- `Checkbox`
- `RadioGroup`
- `Textarea`
- `Field`, `FieldGroup`, `FieldSet`, `FieldLegend`

## Styling Rules

- Use semantic tokens such as `bg-background`, `text-muted-foreground`, `border-border`, `bg-primary`.
- Do not hard-code raw Tailwind colors for product styling unless defining the token system.
- Use `gap-*`, not `space-x-*` or `space-y-*`.
- Use `size-*` when width and height are equal.
- Use `cn()` for conditional classes.
- Avoid manual `z-index` on overlays.
- Use component variants before custom styling.

## Forms

Forms use `FieldGroup` and `Field`. Group related options with `FieldSet` and `FieldLegend`. Option sets with two to seven choices use `ToggleGroup`.

Validation state belongs on both the field container and the control:

- `data-invalid` on the `Field`.
- `aria-invalid` on the input/control.

## Composition

- `TabsTrigger` must be inside `TabsList`.
- Select items belong in `SelectGroup`.
- Dropdown items belong in `DropdownMenuGroup`.
- Dialogs, Sheets, and Drawers must have titles, even if visually hidden.
- Cards use full composition: header, title, description when useful, content, footer when useful.
- Empty states use `Empty`.
- Callouts use `Alert`.
- Loading uses `Skeleton` or `Spinner`.
- Dividers use `Separator`.

## Icons

Icons in buttons use `data-icon`. Do not apply ad hoc sizing classes to icons inside components. Match the deck's icon metaphor and stroke weight; do not swap meaningful finance/study icons for generic approximations.

## CFA Preppy Token Direction

The theme should encode the design deck:

- Deep navy background.
- Graphite/slate surface layers.
- Muted gold primary.
- Blue analytics accent.
- Green success.
- Amber warning.
- Red danger.
- Subtle border contrast.
- Compact control typography.

Token changes belong in the global shadcn/Tailwind theme file for the project once the frontend app exists.
