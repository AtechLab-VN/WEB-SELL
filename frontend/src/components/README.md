# Modern UI Components

Bộ component UI hiện đại cho dự án e-commerce.

## Components

### 1. Button
Component button hiện đại với nhiều variant và size.

```jsx
import Button from './components/Button';

// Basic usage
<Button variant="primary" size="medium">
  Click me
</Button>

// With icon
<Button variant="success" icon={<i className="fas fa-check"></i>}>
  Save
</Button>

// Loading state
<Button loading={true} variant="primary">
  Loading...
</Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'success' | 'danger' | 'outline' | 'ghost'
- `size`: 'small' | 'medium' | 'large'
- `loading`: boolean
- `icon`: React element
- `iconPosition`: 'left' | 'right'

### 2. Card
Component card hiện đại với shadow và hover effects.

```jsx
import Card from './components/Card';

<Card shadow="medium" padding="large" hover={true}>
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>
```

**Props:**
- `shadow`: 'none' | 'small' | 'medium' | 'large'
- `padding`: 'none' | 'small' | 'medium' | 'large'
- `borderRadius`: 'none' | 'small' | 'medium' | 'large'
- `hover`: boolean

### 3. Input
Component input hiện đại với validation và icons.

```jsx
import Input from './components/Input';

<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  error="Email is required"
  icon={<i className="fas fa-envelope"></i>}
/>
```

**Props:**
- `type`: string
- `label`: string
- `error`: string
- `helperText`: string
- `icon`: React element
- `iconPosition`: 'left' | 'right'
- `size`: 'small' | 'medium' | 'large'
- `variant`: 'default' | 'filled' | 'outlined'

### 4. Badge
Component badge hiện đại với nhiều variant.

```jsx
import Badge from './components/Badge';

<Badge variant="success" size="medium">
  Active
</Badge>
```

**Props:**
- `variant`: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'light' | 'dark'
- `size`: 'small' | 'medium' | 'large'
- `rounded`: boolean

### 5. Modal
Component modal hiện đại với animations.

```jsx
import Modal from './components/Modal';

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Modal Title"
  size="medium"
>
  <p>Modal content</p>
</Modal>
```

**Props:**
- `isOpen`: boolean
- `onClose`: function
- `title`: string
- `size`: 'small' | 'medium' | 'large' | 'xl'
- `closable`: boolean

### 6. Toast
Component toast hiện đại với auto-dismiss.

```jsx
import Toast from './components/Toast';

<Toast
  message="Success message"
  type="success"
  duration={5000}
  onClose={() => {}}
/>
```

**Props:**
- `message`: string
- `type`: 'success' | 'error' | 'warning' | 'info'
- `duration`: number (ms)
- `position`: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'

### 7. Loading
Component loading hiện đại với animations.

```jsx
import Loading from './components/Loading';

<Loading message="Loading..." size="large" />
```

**Props:**
- `message`: string
- `size`: 'small' | 'medium' | 'large'

## Usage Examples

### Toast Container
Sử dụng ToastContainer để quản lý toasts globally:

```jsx
import ToastContainer from './components/ToastContainer';

// In App.js
<ToastContainer position="top-right" />

// Show toast anywhere
window.showToast({
  message: 'Success!',
  type: 'success',
  duration: 3000
});
```

### Form with Validation
```jsx
import { useState } from 'react';
import Input from './components/Input';
import Button from './components/Button';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validation logic
    if (!formData.name) {
      setErrors({ name: 'Name is required' });
      return;
    }
    // Submit form
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Name"
        value={formData.name}
        onChange={(e) => setFormData({...formData, name: e.target.value})}
        error={errors.name}
        required
      />
      <Input
        label="Email"
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
        error={errors.email}
        icon={<i className="fas fa-envelope"></i>}
      />
      <Button type="submit" variant="primary">
        Send Message
      </Button>
    </form>
  );
};
```

## Styling

Tất cả components đều có CSS riêng và có thể customize thông qua className prop.

```jsx
<Button className="custom-button" variant="primary">
  Custom Button
</Button>
```

## Responsive Design

Tất cả components đều responsive và hoạt động tốt trên mobile, tablet và desktop.

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+
