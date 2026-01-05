# Customization Guide

## How to Edit Icons

### Method 1: Change Emoji Icons
In `index.html`, find the icon you want to change and replace the emoji:

```html
<!-- Current -->
<div class="icon-image">📷</div>

<!-- Change to any emoji -->
<div class="icon-image">🖼️</div>
```

### Method 2: Use Image Files
1. Create an `icons` folder in your project
2. Add your icon images (PNG, SVG, etc.)
3. Replace the emoji with an image tag:

```html
<!-- Replace this -->
<div class="icon-image">📷</div>

<!-- With this -->
<div class="icon-image"><img src="icons/camera.png" alt="Photo Gallery"></div>
```

4. In `style.css`, uncomment the image styles in the `.icon-image` section (around line 60)

## How to Edit Background

### Method 1: Change Gradient Colors
In `style.css`, find the `:root` section at the top and change the gradient colors:

```css
:root {
    /* Change these hex colors (#667eea and #764ba2) */
    --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

Examples:
- Pink: `linear-gradient(135deg, #f093fb 0%, #f5576c 100%)`
- Blue: `linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)`
- Green: `linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)`
- Orange: `linear-gradient(135deg, #fa709a 0%, #fee140 100%)`

### Method 2: Use Solid Color
In `style.css`, in the `:root` section:

```css
:root {
    --bg-color: #667eea; /* Your color here */
}
```

Then in the `body` and `.desktop` sections, change:
```css
background: var(--bg-gradient);
```
to:
```css
background: var(--bg-color);
```

### Method 3: Use Background Image
1. Add your image to the project folder
2. In `style.css`, in the `:root` section:

```css
:root {
    --bg-image: url('your-background.jpg');
    --bg-size: cover;
    --bg-position: center;
}
```

3. In the `body` and `.desktop` sections, replace:
```css
background: var(--bg-gradient);
```
with:
```css
background-image: var(--bg-image);
background-size: var(--bg-size);
background-position: var(--bg-position);
```

## Quick Examples

### Example 1: Pink gradient background
```css
:root {
    --bg-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}
```

### Example 2: Blue solid color
```css
:root {
    --bg-color: #4facfe;
}
```
Then change `background: var(--bg-gradient);` to `background: var(--bg-color);`

### Example 3: Image background
```css
:root {
    --bg-image: url('wallpaper.jpg');
    --bg-size: cover;
    --bg-position: center;
}
```
Then use `background-image`, `background-size`, and `background-position` instead of `background`.
