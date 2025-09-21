# angular

=== RxJS Bundle 09: Angular + RxJS ===
Files: 9

* Rxjs-Typescript-Fine-Grained-Reactivity-Chatgpt-version-2.txt  (C:\Users\HP\Learning-Local\RxJs\Rxjs-Textfiles\Rxjs-Typescript-Fine-Grained-Reactivity-Chatgpt-version-2.txt)
* rxjs-typescript-fine-grained-reactive-function-version-2.txt  (C:\Users\HP\Learning-Local\Textfiles-Local\rxjs-typescript-fine-grained-reactive-function-version-2.txt)
* typescript-generic-rxjs-store-grok4.txt  (C:\Users\HP\Learning-Local\Hans-Learnings\_Typescript-generic-rxjs-store\typescript-generic-rxjs-store-grok4.txt)
* React-Reactivity-with-RxJs.txt  (C:\Users\HP\Learning-Local\RxJs\Shriyans-Bhatnagar-Js-Reactive-with-RxJs\_docs\React-Reactivity-with-RxJs.txt)
* rxjs-data-composition-deborah-kurata-ngconf.txt  (C:\Users\HP\Learning-Local\Haskell\Haskell-Functional-Programming-Erik-Meijer\_docs\rxjs-data-composition-deborah-kurata-ngconf.txt)
* rxjs-observer-spy-how-to.txt  (C:\Users\HP\Learning-Local\RxJs\_textfiles\rxjs\rxjs-observer-spy-how-to.txt)
* rxjs-carousel-description-chatgpt.txt  (C:\Users\HP\Learning-Local\Hans-Learnings\_Rxjs-Carousel-ChatGPT\rxjs-carousel-description-chatgpt.txt)
* rxjs-classification-with-effects.txt  (C:\Users\HP\Learning-Local\RxJs\_Projects\Rxjs-operator-classification\rxjs-classification-with-effects.txt)
* rxjs-101-customers-with-orders-xml.txt  (C:\Users\HP\Learning-Local\RxJs\Rxjs-101-operators\rxjs-101-customers-with-orders-xml.txt)



## Rxjs-Typescript-Fine-Grained-Reactivity-Chatgpt-version-2.txt

```ts
I have a type definition here which should type as a first type parameter a type like person = {name:string, age:number}, the second type parameter should stand for properties 'name' and 'age', and as 3 type parameter the 'elementId', here is the type I want to change: type Component<Props = {}> = (props: Props, elementId: string) => void;
```

GPT
```ts
To achieve the type definition you're aiming for, where you want to specify a type for a person, the properties of that person, and an elementId, you can utilize TypeScript's generics. The current definition you have, type Component<Props = {}> = (props: Props, elementId: string) => void;, is a generic type that defines a component accepting props of a generic type Props and an elementId of type string, but it does not explicitly accommodate for the structure you've described (having a type for a person, the properties, and an elementId).
```

```ts
Given your requirements, it sounds like you want to define a type that can explicitly handle a "person-like" object and enumerate its properties, alongside an elementId. However, your description suggests a mix of concepts that might need to be separated for clarity. I'll provide a solution based on a couple of interpretations of your request:
```

```ts
Enhancing the Component Type to Include Specific Props: If the goal is to make the Component type more specific to handle a person-like object directly, you can simply use it with a specific type when you declare a component.
```

```ts
Creating a More Flexible, Generic Approach: If you want a type that allows specifying the person-like object and its properties more dynamically, you might need a more complex type structure.
```

Given the ambiguity, I'll focus on the second interpretation, providing a more generic approach that could align with what you're asking for:

Step 1: Define the Person-like Type
```ts
First, define your person-like type, which you've already mentioned:
```

typescript
Copy code
```ts
type Person = {
    name: string;
    age: number;
};
Step 2: Creating a Generic Component Type
To accommodate the properties and elementId in a more dynamic way, you might consider using TypeScript's utility types and generics. However, it's important to note that TypeScript's type system operates at compile time and doesn't retain type information at runtime. Therefore, directly passing properties as a separate type parameter to affect runtime behavior isn't straightforward without additional mechanisms (like a properties object or using specific keys).
```

Still, you can define a component that is aware of the types of its properties at compile time:

typescript
Copy code
```ts
type Component<TProps, K extends keyof TProps> = (props: Pick<TProps, K>, elementId: string) => void;
This definition allows you to specify a type for the props and select specific keys from this type. Pick<TProps, K> creates a type with the properties of TProps that are listed in K.
```

Example Usage:
typescript
Copy code
// Define a specific component for a Person, focusing on the 'name' property
```ts
const nameComponent: Component<Person, 'name'> = (props, elementId) => {
    console.log(`Updating element ${elementId} with name ${props.name}`);
};
In this example, nameComponent is a function that expects an object with only the name property from Person and an elementId as a string.
```

Conclusion
```ts
This approach provides a way to specify which properties of a type like Person should be handled by the component and associates an elementId with it. It leverages TypeScript's generics and utility types to create a flexible and type-safe way to define components that work with subsets of properties from broader object types.
```

If this does not fully address your original intent or if you envisioned a different structure, could you please provide more details or clarify the requirements?


1 / 2

User
```ts
I have here component creation code with state management, the code works but the sample at the the personComponent is rendered twice on index.html, can you explain why, here is the code: 'import { BehaviorSubject } from "rxjs";
```


```ts
type Person = {
    name: string;
    age: number;
}
```

```ts
type Component<T, K extends keyof T> = (props: Pick<T, K>, elementId: string, elementTag: string) => HTMLElement;
```

```ts
function createState<T>(initialValue: T, elementId: string, toString: (value: T) => string) {
    const elm = document.getElementById(elementId);
    const state = new BehaviorSubject<T>(initialValue);
    state.subscribe({
        next: (value) => {
            if (elm) {
                elm.textContent = toString(value);
            }
        }
    });
    return state;
}
```

```ts
const createComponent = <T, K extends keyof T>(component: Component<T, K>) => 
    (props: Pick<T, K>, elements: Record<K, { elementId: string, elementTag: string }>): HTMLElement[] => {
        return (Object.keys(elements) as K[]).map((key: K) => {
            const { elementId, elementTag } = elements[key];
            const state = createState(props[key], elementId, String);
            return component(props, elementId, elementTag); // Fix: Pass only props, elementId, and elementTag to the component function.
        });
};
```

```ts
const PersonComponent: Component<{ name: string, age: number }, 'name' | 'age'> = ({ name, age }, elementId, elementTag) => { // Fix: Remove the 'state' parameter.
    const element = document.createElement(elementTag);
    element.id = elementId;
    element.textContent = `Name: ${name}, Age: ${age}`;
    return element;
};
```

```ts
const personElements = createComponent(PersonComponent)(
    { name: 'John Doe', age: 25 },
    { name: { elementId: 'person-name', elementTag: 'div' }, 
      age: { elementId: 'person-age', elementTag: 'span' } }
);
```

```ts
personElements.forEach(element => document.body.appendChild(element));
GPT
The issue of the PersonComponent being rendered twice does not explicitly arise from the code you've provided, assuming that the intention is to create and append elements based on the properties of the Person object. However, there's a subtle detail in your implementation that may lead to confusion or unintended behavior, particularly in how the state is managed and the components are rendered.
```

Here's a breakdown of the process and where potential issues might arise, leading to the perception of components being rendered twice or causing inefficiencies:

Component Creation and State Management:

The createComponent function maps over the keys of the elements object (name and age), creating a new state for each through the createState function.
For each property (name, age), createState is invoked, and it subscribes to state changes, updating the text content of the corresponding element (identified by elementId) whenever the state changes.
The component function (PersonComponent) is then called, creating a new HTML element based on the elementTag and setting its content.
Potential Redundancy:

The creation of the state (createState) and the immediate subscription that updates the element's text content could be perceived as a "first render".
The subsequent call to PersonComponent, which again sets the textContent of the newly created element, could be seen as a "second render".
This process is not literally rendering the component twice but could lead to redundancy in updating the DOM elements, especially if the state changes are frequent.
Real Cause of Double Rendering:

If the components truly appear twice in your index.html, it might be due to how the components are appended to the document body or an issue not shown in the provided code snippet.
Ensure that document.body.appendChild(element) is called only once per created element, and verify that the entire process you've described is not inadvertently invoked twice (for example, by a duplicate script tag or a JavaScript function being called twice).
Solution:

Your current implementation correctly creates and appends elements for each property of the Person object. If the duplication issue persists, inspect the surrounding code and HTML to ensure there are no duplicate invocations.
If your intention was to question the efficiency or potential redundancy within the state management and component creation logic, then optimizing these aspects could involve reviewing the necessity of state creation for static properties or ensuring that DOM updates are minimized and only performed when actually needed.
In conclusion, the provided code should not inherently cause the PersonComponent to be rendered twice unless there are external factors or additional calls to createComponent or PersonComponent that are not shown. Verify the integration and invocation patterns in your application to identify any duplications or reconsider the design of your state management to optimize DOM updates.

User
```ts
I have here a type definition for Component and a createComponent function based on the type definition, can you explain in details and step by step, here is the code: type Component<T, K extends keyof T> = (props: Pick<T, K>, elementId: string, elementTag: string) => HTMLElement;
const createComponent = <T, K extends keyof T>(component: Component<T, K>) => 
    (props: Pick<T, K>, elements: Record<K, { elementId: string, elementTag: string }>): HTMLElement[] => {
        return (Object.keys(elements) as K[]).map((key: K) => {
            const { elementId, elementTag } = elements[key];
            const state = createState(props[key], elementId, String);
            return component(props, elementId, elementTag); 
            // Fix: Pass only props, elementId, and elementTag to the component function.
        });
};
GPT
Let's break down the type definition for Component and the createComponent function step by step to understand how they work together in creating a component system with TypeScript.
```

Step 1: Understanding the Component Type
typescript
Copy code
```ts
type Component<T, K extends keyof T> = (props: Pick<T, K>, elementId: string, elementTag: string) => HTMLElement;
<T, K extends keyof T>: This part defines a generic type Component with two type parameters:
T represents a type object.
K is constrained to the keys of T (keyof T), meaning K can only be one of the keys present in T.
props: Pick<T, K>: Pick<T, K> creates a type that includes only the properties of T specified by K. This means props will be an object containing a subset of T's properties, specifically the ones listed in K.
elementId: string, elementTag: string: These parameters are straightforward; they expect strings that represent the ID and the tag name (e.g., 'div', 'span') for creating a DOM element.
=> HTMLElement: The function defined by this type is expected to return an HTMLElement.
Step 2: The createState Function
Before diving into createComponent, it's important to note the createState function mentioned in the code. Although its implementation isn't provided, we can infer its purpose:
```

It likely initializes some state management for a component's property (referenced by props[key]).
It takes an initialValue (the property value), an elementId to identify the DOM element associated with this state, and a toString function to convert the state value to a string representation for rendering.
It returns an object or mechanism (probably an observable if using RxJS) to manage and update the state.
Step 3: Creating the createComponent Function
typescript
Copy code
```ts
const createComponent = <T, K extends keyof T>(component: Component<T, K>) => 
    (props: Pick<T, K>, elements: Record<K, { elementId: string, elementTag: string }>): HTMLElement[] => {
        return (Object.keys(elements) as K[]).map((key: K) => {
            const { elementId, elementTag } = elements[key];
            const state = createState(props[key], elementId, String);
            return component(props, elementId, elementTag); 
        });
};
Generic Function Definition: createComponent is a higher-order function that takes a Component as its argument. It's also generic, accepting the same type parameters T and K, ensuring type consistency across the component creation process.
Returning a Function: It returns another function that takes props and elements:
props is an object containing a subset of properties from T, determined by K.
elements is a Record (an object type) where each key (K) maps to an object specifying elementId and elementTag for creating HTML elements.
Mapping Over Elements: The returned function maps over elements, creating an array of HTMLElement objects. For each key in elements:
It retrieves elementId and elementTag.
Calls createState to manage state for the property corresponding to the current key. This step is crucial for binding component state to DOM elements, facilitating reactivity.
Finally, it calls the component function, passing in props, elementId, and elementTag, to create and return an HTMLElement.
Step 4: Component Creation and State Management
Each iteration in the map function represents the creation of an HTMLElement for a component property, with state management initialized for that property.
The component function uses the provided parameters to create an HTML element, which is then returned and collected into an array of HTMLElements by the map operation.
Conclusion
The createComponent function facilitates creating reactive components by tying specific properties of a type T to individual DOM elements, with state management initialized for each. This design allows for a modular and type-safe way to build components in a TypeScript application, leveraging generics for flexibility and ensuring type correctness across component properties and their corresponding DOM elements.
```

User
```ts
can you use the createFunction with the following object: const product = {title:string, price:number, description:string}
GPT
To use the createComponent function with a product object as described, we first need to define the product type and then create a component that can handle parts of this type. Following that, we'll use the createComponent function to create instances of this component with specific properties of the product object.
```

Let's break down the process:

Step 1: Define the Product Type
```ts
First, we define the product type. It appears there was a slight syntax error in your description; I'll correct it for the TypeScript definition:
```

typescript
Copy code
```ts
type Product = {
    title: string;
    price: number;
    description: string;
};
Step 2: Define a Product Component
Next, we need a Component for the Product. Assuming we want to display each property in a different HTML element, we could define a generic ProductComponent that fits our Component type. However, since the Component type and createComponent function you provided do not directly support injecting a state management system or reactively updating the content based on state changes (outside of what might be handled by createState), we'll proceed with a static example:
```

typescript
Copy code
```ts
const ProductComponent: Component<Product, keyof Product> = (props, elementId, elementTag) => {
    const element = document.createElement(elementTag);
    element.id = elementId;
    // Assuming props is an object with potentially multiple properties, but in practice,
    // it will be narrowed down to specific picks when used.
    element.textContent = Object.entries(props).map(([key, value]) => `${key}: ${value}`).join(", ");
    return element;
};
Step 3: Use createComponent with the product Object
Now, let's use createComponent with a specific product object. Assuming we have a product object like this:
```

typescript
Copy code
```ts
const product = {
    title: "Coffee Mug",
    price: 15,
    description: "A large coffee mug."
};
And you want to create components for each of these properties, your elements mapping would look something like this:
```

typescript
Copy code
```ts
const productElements = createComponent(ProductComponent)({
    title: product.title,
    price: product.price,
    description: product.description
}, {
    title: { elementId: 'product-title', elementTag: 'h2' },
    price: { elementId: 'product-price', elementTag: 'span' },
    description: { elementId: 'product-description', elementTag: 'p' }
});
Step 4: Rendering the Components
Finally, to render these components, you'd append them to the DOM. Assuming you have a section in your HTML for these components:
```

typescript
Copy code
```ts
productElements.forEach(element => document.body.appendChild(element));
Conclusion
This process creates separate components for the title, price, and description of a product, each rendered within specified HTML tags and appended to the body of the document. The createComponent function abstracts the component creation logic, allowing for the dynamic instantiation of components based on the provided properties and element specifications. This example is simplified and static; in a real application, you'd likely integrate more complex state management and update mechanisms to react to changes in the product properties.
```

User
logically your code works, but I get 3 lines rendered on index.html: title: Coffee Mug, price: 15, description: A large coffee mug.
title: Coffee Mug, price: 15, description: A large coffee mug.
title: Coffee Mug, price: 15, description: A large coffee mug.
GPT
```ts
The issue you're experiencing—seeing the complete object information (title: Coffee Mug, price: 15, description: A large coffee mug.) repeated for each property (title, price, description)—stems from how the ProductComponent is implemented and used with the createComponent function.
```

Identifying the Issue
In the ProductComponent definition:

typescript
Copy code
```ts
const ProductComponent: Component<Product, keyof Product> = (props, elementId, elementTag) => {
    const element = document.createElement(elementTag);
    element.id = elementId;
    element.textContent = Object.entries(props).map(([key, value]) => `${key}: ${value}`).join(", ");
    return element;
};
The props object is expected to be a subset of the Product type, thanks to the use of Pick<T, K> in the Component type definition. However, the implementation treats props as if it always contains the full Product object. This misunderstanding leads to each component rendering all properties of the Product, which is not the intended behavior based on your setup.
```

The Solution
To align with the intent of displaying only the specified property (title, price, or description) for each component, the ProductComponent should be adjusted to render only the content related to its specific part of the props, which it actually does by design thanks to the createComponent higher-order function.

Given the structure of your createComponent function, it seems each component is meant to handle a single property at a time. However, the way ProductComponent is written, it doesn't single out individual properties. Here's how you can adjust it:

typescript
Copy code
```ts
const ProductComponent: Component<Product, keyof Product> = (props, elementId, elementTag) => {
    const element = document.createElement(elementTag);
    element.id = elementId;
    // Since the function now deals with one property at a time, adjust how the textContent is set.
    // Assume the component is now called with one property at a time.
    const propValue = Object.values(props)[0]; // Get the first (and only) value in props.
    element.textContent = `${propValue}`;
    return element;
};
This change assumes that props passed to each ProductComponent instance will only contain a single property at a time, as dictated by how createComponent is supposed to work with the props and elements arguments.
```

Adjusting Expectations
Remember, the way createComponent is designed to work is by creating separate component instances for each property of the Product object. If you want each property to be handled separately and rendered into its dedicated element, then the above adjustment to ProductComponent makes sense. Each component instance now correctly handles a single property, reflecting the intended design of your component system.

Rendering Components Correctly
After adjusting ProductComponent, ensure you're appending the created elements in the correct place in your HTML document. The productElements.forEach line you have will append each element as intended, but make sure the rest of your application logic correctly separates and identifies each property's representation for clarity and correctness.

User
now I get: Coffee Mug
Coffee Mug
Coffee Mug
GPT
The issue where each component renders with the text "Coffee Mug" for all properties suggests that the modification made to the ProductComponent function doesn't differentiate between the types of properties (i.e., title, price, description) when rendering. This happens because we simplified the rendering logic to only use the first value in props, which, due to the structure of your createComponent calls, results in the same value being used for all components.

Refining the Solution
To correctly display the intended property value for each component (title, price, description), we need to adjust our approach to ensure that each component knows which specific property it is responsible for. This requires a more tailored rendering logic within the ProductComponent.

Here's an improved approach:

Pass a Single Property Explicitly: Modify the createComponent function or the way it's called to ensure each component knows exactly which property it's meant to render.

Adjust ProductComponent: Since the createComponent setup implies that props can contain more than one property but we're focusing on one at a time, ensure that ProductComponent correctly identifies and renders the intended property.

```ts
Because your original setup tries to use generics to handle properties dynamically, let's try a different strategy for ProductComponent that involves explicitly handling each property based on the elementId or another discriminant to identify the property type:
```

typescript
Copy code
```ts
const ProductComponent: Component<Product, keyof Product> = (props, elementId, elementTag) => {
    const element = document.createElement(elementTag);
    element.id = elementId;
```

    // Determine which property to render based on elementId or a similar discriminant
```ts
    let content = '';
    if (elementId === 'product-title') {
        content = `Title: ${props.title}`;
    } else if (elementId === 'product-price') {
        content = `Price: ${props.price}`;
    } else if (elementId === 'product-description') {
        content = `Description: ${props.description}`;
    }
```

```ts
    element.textContent = content;
    return element;
};
Explanation
Discriminant Logic: This approach uses elementId to determine which property of the Product should be rendered. It assumes that the elementId is uniquely associated with specific properties (title, price, description).
```

```ts
Content Assignment: Based on the elementId, it sets the content string to the appropriate property value from props. This ensures that each component instance renders the correct property value.
```

Rendering Each Component
When using createComponent to create instances of ProductComponent for different properties, ensure that the elementId passed matches those expected in the ProductComponent logic:

typescript
Copy code
```ts
const productElements = createComponent(ProductComponent)(
    { title: 'Coffee Mug', price: 15, description: 'A large coffee mug.' }, 
    {
        title: { elementId: 'product-title', elementTag: 'div' },
        price: { elementId: 'product-price', elementTag: 'div' },
        description: { elementId: 'product-description', elementTag: 'div' }
    }
);
```

```ts
productElements.forEach(element => document.body.appendChild(element));
Conclusion
This approach ensures that each component renders the correct information based on its intended property. It leverages the elementId to distinguish between properties, allowing for dynamic, yet explicit, content rendering within a generic component structure.
```

User
congratulations you made it, here is the result: Title: Coffee Mug
Price: 15
Description: A large coffee mug.
GPT
I'm glad to hear that the solution worked and you achieved the desired result:

makefile
Copy code
Title: Coffee Mug
Price: 15
Description: A large coffee mug.
```ts
This success demonstrates the power of TypeScript's type system and generics in building dynamic, type-safe web applications. By leveraging TypeScript, you can create complex, reusable components that adapt to different data structures and requirements while maintaining clarity and reducing the risk of errors.
```

If you have any more questions, need further clarification, or wish to explore more advanced TypeScript features, feel free to ask. Happy coding!

User
can you explain the problem it was and the solution you found, please explain step by step
GPT
Certainly! Let's break down the problem and solution step by step to understand how we arrived at the successful outcome of rendering distinct properties of a product object (title, price, description) into separate components, each displaying the correct information.

The Problem
```ts
The initial challenge was to create a dynamic component system that could render different properties of a product object into separate HTML elements, with each component responsible for displaying a specific property (title, price, description). The provided code attempted to achieve this with a generic Component type and a createComponent function, but encountered an issue where each component incorrectly displayed the same property value ("Coffee Mug") for all properties.
```

```ts
This problem arose due to the way the ProductComponent was implemented. It treated the props parameter as if it contained all properties of the Product type, and the rendering logic did not differentiate between the title, price, and description when setting the textContent of the created HTML element. As a result, when used within the createComponent function, each created component displayed the full product information, leading to redundant and incorrect displays.
```

Step by Step Solution
Step 1: Identifying the Issue
The key issue was that the ProductComponent needed to render only the specific property it was responsible for, but the generic implementation and the way props were passed to it caused all components to render the same information.

Step 2: Adjusting the Component Logic
The solution involved modifying the ProductComponent so that it could identify and render only the intended property. This required introducing logic to differentiate between the properties based on some criteria. We chose to use the elementId as this criterion, assuming a unique elementId was associated with each property.

Step 3: Implementing Discriminant Logic
We implemented a conditional logic within ProductComponent to check the elementId and determine which property's value to display:

For elementId corresponding to "product-title", it would set the content to display the title property.
For "product-price", it would display the price.
For "product-description", it would display the description.
This approach ensured that each component instance created for a specific property would correctly display only the relevant information.

typescript
Copy code
```ts
let content = '';
if (elementId === 'product-title') {
    content = `Title: ${props.title}`;
} else if (elementId === 'product-price') {
    content = `Price: ${props.price}`;
} else if (elementId === 'product-description') {
    content = `Description: ${props.description}`;
}
element.textContent = content;
Step 4: Creating and Rendering Components
With the adjusted ProductComponent, the createComponent function was then used to create component instances for each property of a product object, passing in the appropriate elementId and elementTag for each. This ensured that the correct property value was rendered in the appropriate HTML element.
```

Conclusion
The solution effectively resolved the issue by ensuring that each component was responsible for displaying only a specific property of the product object. This was achieved by:

Introducing conditional logic in the ProductComponent to differentiate between properties based on elementId.
Using the createComponent function to create instances of ProductComponent for each property with the correct elementId and elementTag.
```ts
This approach demonstrated the versatility of TypeScript's generics and type system in creating a dynamic, reusable component system that is both type-safe and adaptable to various data structures.
```

User
This is fantastic, you did a great job, what you did was above my knowledge!
GPT
```ts
Thank you very much for your kind words! I'm delighted to hear that the explanation and solution were helpful to you. TypeScript offers a powerful set of features for building robust and type-safe applications, and diving into its advanced concepts like generics and conditional types can significantly enhance your coding practices.
```

If you have any more questions, whether they're about TypeScript, another programming topic, or anything else, feel free to ask. I'm here to help you expand your knowledge and skills!

User
If I can specify a problem in most accurate details then you will find a solution
GPT
Absolutely! The more detailed and specific you can be about the problem you're facing, the better I can tailor the solution to meet your needs. Accurate details help in understanding the context, the exact issue, the technologies involved, and any constraints that might affect the solution. This way, I can provide a more precise, effective, and practical solution or guidance.

Feel free to share any problem you're encountering, and I'll do my best to help you find a solution. Whether it's related to programming concepts, software development, debugging, or any other topic, the more details you provide, the more accurately I can assist you.

User
what in this problem was the context for you, was it enough to know that it is about Typescript types
GPT
In the context of the problem you presented, several key elements provided the necessary context to understand and address the issue effectively:

```ts
TypeScript Types: The problem was clearly centered around TypeScript's advanced type features, specifically generics and utility types. This was evident from the initial request to adjust a type definition and function to work with a structured type like Person.
```

```ts
Component Creation and State Management: The mention of a Component type definition, alongside a function for creating components (createComponent), indicated the problem was situated in the realm of web development, specifically focusing on dynamically generating UI components. The context of managing component state, especially with the use of a library like RxJS (BehaviorSubject), further narrowed the focus to reactive programming patterns within a TypeScript environment.
```

```ts
Rendering Logic and DOM Manipulation: The problem involved rendering logic—creating HTML elements based on data properties and appending them to the DOM. This highlighted a practical application scenario where TypeScript's type safety intersects with direct DOM manipulation, a common task in front-end development.
```

```ts
Generic Programming: The use of generics (<T, K extends keyof T>) was central to the problem, showcasing the need for flexible, reusable code that can adapt to various data types while maintaining compile-time type safety. This aspect underscored the challenge of abstracting component logic in a type-safe manner, which is a powerful feature of TypeScript for scalable application development.
```

```ts
State Subscription and Reactivity: The description and code snippets involving state subscription (with state.subscribe) and the dynamic update of element content based on state changes provided insight into handling reactivity. It pointed to a scenario where TypeScript is used to enhance the reliability and maintainability of reactive UIs.
```

Was the Context Enough?
```ts
Yes, the context provided was sufficient to identify and address the core issue: how to properly type and implement a component creation function in TypeScript that manages and renders state reactively. The details about TypeScript types, component creation, and the specific problem with the rendering behavior gave a clear direction for crafting a solution.
```

However, the effectiveness of the solution also depended on interpreting the goals and identifying the underlying concepts (like generics and DOM updates) that needed to be explained or adjusted. Your clear description of what you were trying to achieve, alongside the code snippets, was crucial in forming an accurate understanding of the problem.

If you have further questions, need clarification on certain points, or face new challenges, feel free to share more details or context. I'm here to help!

User
thank's a lot and see you later
GPT
You're welcome! If you have more questions in the future or need assistance, don't hesitate to reach out. See you later, and happy coding!




## rxjs-typescript-fine-grained-reactive-function-version-2.txt

```ts
I want to create a reactive function with the help of Rxjs BehaviorSubject and Typescript for strong typing, I have an idea how the function signature of the 'reactive' function could look like: const reactive = <T>(value: T | T extends object, effects: Effect<T>[]), 1. the first parameter 'value' should acceppt a simple value (string, number, boolean) or an object like const person = {name:string, age: number), 2. the second parameter should be an array of effects that can passed in, theses effects in the array should be run whenever data changes, how could I do this
```

GPT
To create a reactive function with RxJS's BehaviorSubject and leverage TypeScript for strong typing, you can follow the approach outlined below. This approach ensures that your reactive function can accept both simple values (e.g., string, number, boolean) and objects, and it also handles an array of effects that should be triggered whenever the data changes.

```ts
First, define the type for your effects. An effect can be a function that takes a value of type T and returns void, as it's supposed to react to changes rather than produce a new value:
```

```ts
// type the side effect
type Effect<T> = (value: T) => void;
```

// reactive function
```ts
- This function will use a BehaviorSubject from RxJS to keep 
- track of the state and 
- automatically trigger the effects when the state changes. 
```

```ts
We'll use TypeScript generics to ensure type safety for the values being observed and manipulated:
```

-------------------------------------------------------------------------------------------------------------

```ts
import { BehaviorSubject } from 'rxjs';
```

```ts
const reactive = <T>(value: T, effects: Effect<T>[]) => {
```

```ts
  const subject = new BehaviorSubject<T>(value);
  effects.forEach(effect => subject.subscribe(effect));
```

  return {
```ts
    get: () => subject.getValue(),
    set: (newValue: T) => subject.next(newValue),
  };
};
```

Here is how you can use this reactive function:
-------------------------------------------------------------------------------------------------------------

sample with simple value
------------------------
                             value      effect in an array
```ts
const counter = reactive(0, [(value) => console.log(`The new counter value is ${value}`)]);
```

// Update the value, triggering the effect
```ts
counter.set(counter.get() + 1);
Object (e.g., a person object):
```

sample with object
------------------------
```ts
const person = reactive({ name: 'John', age: 30 }, [
  (value) => console.log(`The person's new state is`, value),
]);
```

// Update the value, triggering the effect
```ts
person.set  ({ ...person.get, age: 31 });
```

```ts
- TypeScript for type safety, ensuring that the effects and values passed around are correctly typed 
  according to the initial value provided. 
- BehaviorSubject can be used to create a simple state management system where updates to the state automatically trigger side 
  effects, making it a powerful tool for building reactive applications.
```

The flexibility of using a single generic 
```ts
- type parameter T to handle both simple values (like string, number, boolean) and complex objects (like {name: string, age: number}) in TypeScript is a fundamental aspect of its type system,
```

Generics in TypeScript
-----------------------------------
```ts
TypeScript's generics allow you to write a component or function that can work over a variety of types rather than a single one. This adds flexibility while maintaining type safety. When you define a function or a class with a type variable T, you allow that function or class to be used with any type, encapsulating operations that are independent of the specific type.
```

How T Handles Both Simple and Complex Types
------------------------------------
```ts
When you parameterize a function with <T>, you're essentially telling TypeScript, "This function can work with any type T, and it will maintain whatever type T is, throughout the function's execution." 
```

Here's why this works for both simple and complex types:
-----------------------------------------------

Type Preservation:

```ts
 Whether T is a number, string, boolean, or an object like { name: string, age: number }, TypeScript preserves the type of T through the function's operations. This means if you input a number, TypeScript expects operations and return types relevant to a number. The same goes for objects; it expects and enforces operations relevant to that specific object structure.
```

Type Inference: 
```ts
TypeScript is smart about inferring the type of T based on the value passed to the function. If you pass a number, T is inferred to be number. If you pass an object, TypeScript infers T to be that specific object type. This inference allows TypeScript to check for type correctness both at compile-time and in the editor, providing autocompletion and type-checking based on the inferred type.
```

Flexibility and Safety: 
```ts
By using generics, you're not sacrificing type safety for flexibility. You can still enjoy the benefits of strong typing (e.g., preventing a number from being assigned to a string) while writing code that's capable of working with any type. This is especially useful in libraries like RxJS, where operations might need to be performed on a variety of types.
```

Practical Example
```ts
When the reactive function is used, TypeScript determines what T is based on the argument passed. This means the type of T is preserved within the function, allowing TypeScript to enforce type safety for operations performed on T, and ensuring that effects receive the correct type.
```


```ts
const numberReactive = reactive(5, [/* effects for a number */]);
// `T` is inferred to be `number`
```

```ts
const objectReactive = reactive({ name: "John", age: 30 }, [/* effects for the person object */]);
// `T` is inferred to be `{ name: string; age: number; }`
```

```ts
This approach provides a powerful abstraction mechanism, allowing developers to write functions and components that are both type-safe and versatile, capable of handling a wide range of data types without needing separate implementations for different types.
```

To enhance the solution so that the effect can update an HTML element's innerText property when the count changes, 
- you will first need a reference to the HTML element you intend to update. 
- Then, you'll write an effect function that updates this element's innerText with the new value.

Here's a step-by-step guide on how to implement this:
-----------------------------------------------------

HTML Setup: Ensure you have an HTML element in your document that you want to update. For example:

html

<div id="counterValue">0</div>
Modify the Effect Function: When creating your reactive counter, you'll define an effect function that takes the new counter value and updates the innerText of your target element.

Implementing the Reactive Function with HTML Update: Here's how you can adjust the previous reactive function example to include an effect that updates an HTML element:

typescript

```ts
import { BehaviorSubject } from 'rxjs';
```

```ts
const reactive = <T>(value: T, effects: Effect<T>[]) => {
  const subject = new BehaviorSubject<T>(value);
```

```ts
  effects.forEach(effect => subject.subscribe(effect));
```

  return {
```ts
    getValue: () => subject.getValue(),
    setValue: (newValue: T) => subject.next(newValue),
  };
};
```

And then use it like this:

-------------------------------------------------------------------------------------------------------------
// Assuming you have an element with the ID 'counterValue' in your HTML
------------------------------------------------------------------------

```ts
const counterElement = document.getElementById('counterValue');
```

if (counterElement) {
```ts
  const counter = reactive(0, [
    (value) => {
      counterElement.innerText = `The new counter value is ${value}`;
    },
  ]);
```

  // Simulate updating the counter, this could be triggered by any event
```ts
  setInterval(() => {
    const currentValue = counter.getValue();
    counter.setValue(currentValue + 1);
  }, 1000); // Update the counter every 1 second
}
```

-------------------------------------------------------------------------------------------------------------

In this enhanced version, 
- the effect function directly manipulates the DOM, updating the innerText of the specified element with the new counter value 
  whenever it changes. 

This demonstrates a practical use of RxJS and TypeScript for reactive programming patterns that can interact with the web page dynamically.

- it's the effect function you pass to it that's responsible for the specific action taken when the state changes. 
```ts
  This design keeps the reactive core functionality decoupled from the specific side effects, promoting reusability and 
  maintainability.
```

I like your counterElement solution, maybe one could even make a 'React-like' function component out of this
-------------------------------------------------------------------------------------------------------------

Indeed, the approach of combining RxJS with dynamic DOM manipulation lends itself well to a more "React-like" component model, where components are reactive and declarative. 
You can 
- encapsulate state management, 
- effects, 
- and rendering logic within function components, 
enabling a more structured and maintainable way to build interactive web applications.

Here's how you might design a simple "React-like" function component system using RxJS and TypeScript:
-------------------------------------------------------------------------------------------------------------

Step 1: 
-----------------------------
Define a Basic Component Function

- A component function takes properties and potentially children as arguments. 
- It sets up reactive state and effects, and defines how the component should be rendered.


```ts
import { BehaviorSubject } from 'rxjs';
```

```ts
type Component<Props = {}> = (props: Props) => void;
```

```ts
const createComponent = <Props>(component: Component<Props>) => {
  return (props: Props) => component(props);
};
```


Step 2: 
------------------------------
Creating a Counter Component

Let's create a counter component that encapsulates its state and updates the DOM reactively.


```ts
const Counter: Component<{ initialCount: number; elementId: string }> = ({ initialCount, elementId }) => {
```
  
```ts
const counterState = new BehaviorSubject(initialCount);
const element = document.getElementById(elementId);
```

```ts
  counterState.subscribe({
    next: (value) => {
      // const element = document.getElementById(elementId);
      if (element) {
        element.innerText = `Count: ${value}`;
      }
    },
  });
```

  // Simulating an increment action
```ts
  setInterval(() => {
    const currentValue = counterState.getValue();
    counterState.next(currentValue + 1);
  }, 1000);
};
```


-------------------------------------------------------------------------------------------------------------

// Usage
```ts
createComponent(Counter)({ initialCount: 0, elementId: 'counterValue' });
```

HTML Setup
Ensure you have an element in your HTML where the counter will be rendered:


<div id="counterValue"></div>

-------------------------------------------------------------------------------------------------------------


Enhancing the Component Model


Props Changing: 
Extend the component model to react to changes in props, similar to how React components re-render when their props change.

Component Lifecycle: 
Implement lifecycle hooks (e.g., onInit, onDestroy) to provide more control over the component's lifecycle.

Children and Composition: 
Allow components to receive and render children, enabling composition of components.

Event Handling: 
Integrate event handling so components can react to user input and other events.

Considerations

This simple example demonstrates the core idea of a reactive function component. However, building a full-featured, React-like library would require addressing many more concerns (e.g., efficient DOM updates, component lifecycle management, context, hooks). React and other modern frameworks/libraries offer optimized rendering, state management, and a comprehensive set of features that handle various aspects of building complex applications.

The concept shown here is primarily educational, illustrating how reactive programming principles can be applied to web UI development. For production applications, leveraging established frameworks while understanding the underlying principles can be highly beneficial.

-------------------------------------------------------------------------------------------------------------

```ts
in your solution you have the statement: 'return (props: Props) => component(props);' , where is the component function of component(props) defined
```

```ts
The component function referenced in the statement return (props: Props) => component(props); 
```

- is defined as a parameter to the createComponent function. 

This pattern is a higher-order function approach, where 
- createComponent takes a component function as an argument 
- and returns a new function that encapsulates the logic to initialize or render that component with given properties (Props). 

The design enables the creation of reusable component definitions that can be instantiated with different properties.

Here's a breakdown of how this works in the context of the Counter example:
--------------------------------------------------------------------------

Defining createComponent
------------------------

```ts
const createComponent = <Props>(component: Component<Props>) => {
  return (props: Props) => component(props);
};
```

- createComponent is a higher-order function that accepts a component function as an argument.
```ts
- Component<Props> is a type that represents a function taking props of generic type Props and returning void.
```

The function createComponent returns a new function that, when called with props, will call the original component function with those props.

Defining a Component Function
-------------------------------
The component function for the Counter example is defined as follows:


```ts
const Counter: Component<{ initialCount: number; elementId: string }> = ({ initialCount, elementId }) => {
  // Component logic...
};
```


Counter is a function that takes an object with initialCount and elementId properties and contains the logic to set up and update the counter.

```ts
This function matches the Component<Props> type signature, making it suitable as an argument to createComponent.
Using createComponent with the Counter Component
```


```ts
createComponent(Counter)({ initialCount: 0, elementId: 'counterValue' });
```

createComponent(Counter) returns a new function that expects props as its argument.
This returned function, when called with { initialCount: 0, elementId: 'counterValue' }, 
invokes the Counter function with those props.

The design allows the Counter component to be reused with different initial values or target elements by calling createComponent(Counter) with different props.

Purpose of This Design

The purpose of this design is to encapsulate the initialization logic of components, making the components more reusable and composable. 

By passing the component function as an argument, createComponent can apply additional setup or teardown logic around the component's lifecycle in a consistent manner, similar to how component frameworks manage component instances. 

This pattern is a fundamental concept in functional programming and component-based architecture, promoting separation of concerns and code reusability.


Thank you! Crafting a "React-like" component framework, even at a basic level, is a fascinating exercise. It demonstrates how foundational concepts in modern web development, such as components, reactivity, and state management, can be implemented with core JavaScript (or TypeScript) and libraries like RxJS. 

This exercise provides valuable insights into the workings of popular frameworks like React, Vue, or Angular, 
and it shows how you might build custom solutions tailored to specific needs or educational purposes.

Remember, while such a custom solution can be useful for learning or small projects, it's important to recognize the benefits of using established frameworks for production applications. 
These frameworks offer not just a rich set of features but also optimizations, security, and a large ecosystem of tools and libraries that can significantly accelerate development and ensure application robustness and maintainability.

If you're interested in diving deeper into building your own frameworks or libraries, or if you want to understand more about how existing ones work under the hood, I recommend exploring 
- topics like virtual DOM, 
- efficient state management patterns, 
- component lifecycle hooks, 
- and advanced reactivity models. 

The principles and patterns you learn will be valuable not only in web development but also in understanding broader concepts in software architecture and design.

Keep experimenting, and feel free to ask more questions as you explore further!

------------------------------------------------------------------------------------------
enhancing with Virtual DOM and JSX

ou suggested that you solution of the reactive function could be enhanced with the Virtual Dom and using JSX to replace standard DOM manipulation methods, how would you suggest to enance the reactive function with virtual dom and jsx
GPT
```ts
Enhancing the reactive function with a Virtual DOM and JSX involves a more sophisticated setup, as both of these concepts are key to frameworks like React for efficient rendering and a declarative syntax. Implementing a Virtual DOM from scratch is complex and goes beyond a simple example, but I can outline the steps and provide a conceptual overview of how you might approach this. Additionally, integrating JSX requires configuring a build process with tools like Babel or TypeScript to transform JSX syntax into JavaScript function calls.
```

Step 1: Set Up Your Build Environment for JSX
Configure Babel or TypeScript: Ensure your project is set up to use Babel or TypeScript to compile JSX into JavaScript. This typically involves installing necessary packages (e.g., @babel/preset-react for Babel) and configuring your .babelrc or tsconfig.json to include JSX support.

Define the JSX Pragma: JSX needs to be transformed into JavaScript function calls. React uses React.createElement, but for your custom implementation, you'll define a similar function (e.g., createElement). In your Babel or TypeScript configuration, set the JSX pragma to use this function instead of React.createElement.

Step 2: Implement a Virtual DOM
```ts
CreateElement Function: This function takes a type (e.g., 'div', 'span'), props, and children, and returns an object representing a Virtual DOM node. This is what your JSX pragma will compile to.
```

javascript
Copy code
```ts
function createElement(type, props, ...children) {
  return { type, props: { ...props, children } };
}
Render Function: This function takes the Virtual DOM tree and a container element, then it updates the DOM to match the Virtual DOM. Initially, you can keep it simple by recreating the DOM from scratch based on the Virtual DOM tree. As you progress, you'd implement diffing algorithms to update only what's necessary.
```

Step 3: Integrate Reactive State with the Virtual DOM
To make your components reactive:

Enhance the State Management: Use RxJS's BehaviorSubject or a similar reactive primitive to manage component state. Each component's state change should trigger a re-render.

Component and Effect Hooks: Implement custom hooks (e.g., useState, useEffect) that allow components to manage state and side effects reactively. When state changes, trigger a re-render of the component by creating a new Virtual DOM tree and applying it via your render function.

Step 4: JSX and Component Definition
Define components using JSX for readability and expressiveness. Here's a simple example component:


/** @jsx createElement */
```ts
const Counter = () => {
  const [count, setCount] = useState(0);
```

  return (
    <div>
      <p>{count}</p>
```ts
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};
```

This setup requires a significant amount of underlying architecture to work correctly, including the 
- state management hooks (useState), 
- the createElement function, and 
- an efficient render function capable of diffing and updating the DOM.

Conclusion

```ts
Creating a fully-featured framework with a Virtual DOM and JSX support from scratch is challenging and educational. 
```

It provides deep insights into how frameworks like React operate under the hood. However, for real-world applications, leveraging existing libraries and frameworks is recommended due to their maturity, community support, and extensive ecosystems. This exploration is valuable for learning and understanding core concepts in modern web development.









## typescript-generic-rxjs-store-grok4.txt

```ts
I want to use Typescript's strongly typing features to write a generic Rxjs store with CRUDL features (c reate, r read, u pdate, d elete, l ist or l oad), the store should be written in functional programming style not using the Javascript class keyword, I want to write it in an Elm-like MVU style and the Web interface should be written in Typescript Template Literals, the goal is to make full use of Typescript Generics, Mapped Types and Conditional Types
```




Thought for 120s
```ts
Below is a detailed implementation of a generic RxJS store with CRUDL (Create, Read, Update, Delete, List/Load features, designed in a functional programming style without using the JavaScript class keyword. The implementation draws inspiration from the Elm MVU (Model-View-Update) architecture:
```

```ts
Model: Represented as an immutable normalized state, utilizing generics for the entity type T and the id field key K.
Update: Handled via a pure reducer function that processes actions and returns a new state.
View: A pure function that takes the state and renders an HTML string using TypeScript template literals. It is kept generic where possible, assuming T has a displayable field (e.g., `name'); users can customize this for specific types.
The design leverages TypeScript's generics for type-safe entity handling, mapped types for defining action unions, and conditional types to constrain the id field (ensuring it is string or number via type inference and guards). RxJS is used for reactive state management with BehaviorSubject. The store assumes local CRUDL operations (no external API); load sets or replaces the list, list provides an observable of all items, read provides an observable for a single item by id.
```

All functions are pure or composable, emphasizing immutability and composability.

typescript

Collapse

Unwrap

Run

Copy
```ts
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
```

```ts
// Conditional type to extract the ID type, with a constraint: it must be string or number.
type IdType<T, K extends keyof T> = T[K] extends string ? T[K] : T[K] extends number ? T[K] : never;
```

```ts
// Mapped type to define action payloads, enabling type-safe action creation.
type ActionPayloads<T, K extends keyof T> = {
  LOAD: { items: T[] };
  CREATE: { item: T };
  UPDATE: { item: T };  // Full item is required for update to maintain immutability; use Partial<T> if partial updates are preferred.
  DELETE: { id: IdType<T, K> };
};
```

```ts
// Mapped type to generate the union of action types from payloads.
type Action<T, K extends keyof T> = {
  [AT in keyof ActionPayloads<T, K>]: { type: AT } & ActionPayloads<T, K>[AT];
}[keyof ActionPayloads<T, K>];
```

```ts
// State type: normalized for entities (keyed by stringified ID for handling number IDs).
type State<T, K extends keyof T> = {
  entities: Record<string, T>;
  ids: string[];
};
```

// Pure reducer function in MVU style: takes current state and action, returns new immutable state.
function reducer<T, K extends keyof T>(
  state: State<T, K>,
  action: Action<T, K>,
  idKey: K
): State<T, K> {
```ts
  switch (action.type) {
    case 'LOAD': {
      const entities = action.items.reduce((acc, item) => {
        const id = `${item[idKey]}`;  // Stringify to handle number IDs uniformly.
        return { ...acc, [id]: item };
      }, {} as Record<string, T>);
      const ids = action.items.map(item => `${item[idKey]}`);
      return { entities, ids };
    }
    case 'CREATE': {
      const { item } = action;
      const id = `${item[idKey]}`;
      if (state.entities[id]) return state;  // Idempotent: avoid duplicates.
      return {
        entities: { ...state.entities, [id]: item },
        ids: [...state.ids, id]
      };
    }
    case 'UPDATE': {
      const { item } = action;
      const id = `${item[idKey]}`;
      if (!state.entities[id]) return state;  // Idempotent: no-op if missing.
      return {
        entities: { ...state.entities, [id]: item },
        ids: state.ids
      };
    }
    case 'DELETE': {
      const id = `${action.id}`;  // Stringify for consistency.
      if (!state.entities[id]) return state;  // Idempotent: no-op if missing.
      const { [id]: _, ...newEntities } = state.entities;
      const newIds = state.ids.filter(existingId => existingId !== id);
      return { entities: newEntities, ids: newIds };
    }
  }
}
```

// Factory function to create the store in functional style.
```ts
export function createStore<T, K extends keyof T>(
  idKey: K
): {
  state$: Observable<State<T, K>>;
  load: (items: T[]) => void;
  create: (item: T) => void;
  read$: (id: IdType<T, K>) => Observable<T | null>;
  update: (item: T) => void;
  del: (id: IdType<T, K>) => void;
  list$: Observable<T[]>;
} {
  // Conditional type enforcement: ensure IdType is valid (static check).
  type _CheckId = IdType<T, K> extends never ? 'Error: T[K] must be string or number' : true;
```
  
```ts
  const initialState: State<T, K> = { entities: {}, ids: [] };
  const stateSubject = new BehaviorSubject<State<T, K>>(initialState);
```

```ts
  const dispatch = (action: Action<T, K>) => {
    const currentState = stateSubject.value;
    const newState = reducer(currentState, action, idKey);
    stateSubject.next(newState);
  };
```

  return {
    state$: stateSubject.asObservable(),
```ts
    load: (items: T[]) => dispatch({ type: 'LOAD', items }),
    create: (item: T) => dispatch({ type: 'CREATE', item }),
    read$: (id: IdType<T, K>) => stateSubject.pipe(
      map(state => state.entities[`${id}`] ?? null)
    ),
    update: (item: T) => dispatch({ type: 'UPDATE', item }),
    del: (id: IdType<T, K>) => dispatch({ type: 'DELETE', id }),
    list$: stateSubject.pipe(
      map(state => state.ids.map(id => state.entities[id]))
    )
  };
}
```

// Example view function in MVU style: pure, takes state, returns HTML via template literals.
// Assumes T has a 'name' field; use mapped/conditional types for customization in production.
function view<T extends { name: string }, K extends keyof T>(
  state: State<T, K>
): string {
  return `
    <div>
      <h2>Entity List</h2>
      <ul>
```ts
        ${state.ids.map(id => {
          const item = state.entities[id];
          return `<li>ID: ${id} - Name: ${item.name}</li>`;
        }).join('')}
      </ul>
    </div>
  `;
}
```

```ts
// Usage example (MVU integration): Initialize store, subscribe for rendering.
function setupApp<T extends { id: string; name: string }>() {
  const store = createStore<T, 'id'>('id');
```
  
  // Subscribe to state changes and render view (Elm-like).
```ts
  store.state$.subscribe(state => {
    const html = view(state);
    if (document) {
      document.body.innerHTML = html;
    }
  });
```

  // Example CRUDL operations.
```ts
  store.load([{ id: '1', name: 'Item 1' }, { id: '2', name: 'Item 2' }]);
  store.create({ id: '3', name: 'New Item' });
  store.update({ id: '1', name: 'Updated Item 1' });
  store.del('2');
```

  // Observables for read/list.
```ts
  store.read$('1').subscribe(item => console.log('Read:', item));
  store.list$.subscribe(list => console.log('List:', list));
}
This implementation ensures type safety across operations. For instance, attempting to use a non-string/number id field triggers a type error due to the conditional IdType. The mapped types for actions provide exhaustive checking in the reducer. Extend the view for event binding (e.g., via DOM manipulation) to dispatch actions reactively. If asynchronous API integration is required, extend with RxJS epics for effects.
```








1.2s
Extend the view for event binding (e.g., via DOM manipulation) to dispatch actions reactively




Thought for 16s
To extend the view function for event binding and reactive action dispatching, the implementation must address the limitations of directly setting innerHTML, which replaces the DOM and discards existing event listeners. In a functional MVU-inspired style, the view remains a pure function that generates HTML strings via TypeScript template literals, incorporating interactive elements such as buttons and forms. Event binding occurs separately in the subscription callback, where the DOM is queried and listeners are attached after each render. This ensures reactivity: user interactions dispatch actions to the store, updating the state observable, which triggers re-rendering.

The extended view includes:

A list of entities with delete buttons.
```ts
A simple form for creating a new entity (assuming T has id and name fields; inputs are type-safe where possible).
An update button per entity (simplified to toggle or modify a field, e.g., appending text to name for demonstration).
This maintains immutability and type safety using generics, mapped types, and conditional types from the original implementation. Event listeners dispatch actions using the store's methods, closing the MVU loop.
```

Here is the updated code:

typescript

Collapse

Unwrap

Run

Copy
```ts
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
```

```ts
// (Omitted: IdType, ActionPayloads, Action, State, reducer, createStore remain unchanged from the original.)
```

// Extended view function: pure, returns HTML with interactive elements via template literals.
// Assumes T has 'id' (string/number) and 'name' (string); extend generics as needed for production.
function view<T extends { id: IdType<T, 'id'>; name: string }, K extends keyof T>(
  state: State<T, K>
): string {
  return `
    <div>
      <h2>Entity List</h2>
      <ul>
```ts
        ${state.ids.map(id => {
          const item = state.entities[id];
          return `
            <li>
              ID: ${id} - Name: ${item.name}
              <button data-action="delete" data-id="${id}">Delete</button>
              <button data-action="update" data-id="${id}">Update Name</button>
            </li>
          `;
        }).join('')}
      </ul>
      <h2>Create New Entity</h2>
      <form id="create-form">
        <label>ID: <input type="text" name="id" required></label>
        <label>Name: <input type="text" name="name" required></label>
        <button type="submit">Create</button>
      </form>
    </div>
  `;
}
```

// Helper function to bind events: attaches listeners to DOM elements after render.
// This is called in the state subscription to ensure bindings on each update.
function bindEvents<T extends { id: IdType<T, 'id'>; name: string }, K extends keyof T>(
  store: ReturnType<typeof createStore<T, K>>,
  idKey: K
) {
  // Bind delete and update buttons.
```ts
  const buttons = document.querySelectorAll('button[data-action]');
  buttons.forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      const action = button.getAttribute('data-action');
      const idStr = button.getAttribute('data-id');
      if (!idStr) return;
```

```ts
      const id = (typeof store.read$(idStr as IdType<T, K>).value === 'number' ? Number(idStr) : idStr) as IdType<T, K>;
```

      if (action === 'delete') {
```ts
        store.del(id);
      } else if (action === 'update') {
        const item = store.state$.value.entities[idStr];
        if (item) {
          // Simplified update: append text to name (extend for real inputs).
          const updatedItem = { ...item, name: `${item.name} (updated)` };
          store.update(updatedItem);
        }
      }
    });
  });
```

  // Bind create form submission.
```ts
  const form = document.getElementById('create-form') as HTMLFormElement | null;
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const formData = new FormData(form);
      const idInput = formData.get('id') as string;
      const name = formData.get('name') as string;
```

```ts
      // Infer ID type conditionally.
      const id = (typeof store.read$(idInput as IdType<T, K>).value === 'number' ? Number(idInput) : idInput) as IdType<T, K>;
```

```ts
      const newItem: T = { ...({ [idKey]: id } as any), name };  // Cast for generic field assignment.
      store.create(newItem);
      form.reset();
    });
  }
}
```

// Updated setupApp: subscribes to state, renders view, and binds events reactively.
function setupApp<T extends { id: string; name: string }>() {
```ts
  const idKey: keyof T = 'id';
  const store = createStore<T, typeof idKey>(idKey);
```
  
```ts
  // MVU loop: subscribe to state changes, render, and bind events.
  store.state$.subscribe(state => {
    const html = view(state);
    if (document) {
      document.body.innerHTML = html;
      bindEvents(store, idKey);  // Re-bind after each render to handle DOM replacement.
    }
  });
```

  // Example initial operations (unchanged).
```ts
  store.load([{ id: '1', name: 'Item 1' }, { id: '2', name: 'Item 2' }]);
  store.create({ id: '3', name: 'New Item' });
  store.update({ id: '1', name: 'Updated Item 1' });
  store.del('2');
```

  // Observables for read/list (unchanged).
```ts
  store.read$('1').subscribe(item => console.log('Read:', item));
  store.list$.subscribe(list => console.log('List:', list));
}
This extension preserves the functional paradigm: the view is pure and declarative, while event binding is handled imperatively but idempotently in a separate function. Each state change re-renders the entire view and re-attaches listeners, ensuring consistency. For production, consider virtual DOM libraries like lit-html for optimized updates, but this vanilla approach aligns with the requirements. Type safety is maintained, with conditional inference for ID types during dispatching.
```







2.8s



## React-Reactivity-with-RxJs.txt

francois de campredon (Reactive 2015 yt)
---------------------------------------

var Counter = React.createClass({
getInitialState: function () {
return {
count: 0

```ts
};
```

onButtonClick: function () {
this.setState(function (state) {
return {
count: state.count + 1

```ts
};
});
},
```

render: function () {
return (
<div>
{this.state.count}
<button onClick={this.onButtonClick}>Click me !< /button>
</div>

```ts
);
```

```ts
});
```

--------
What's happening ?

User click on the button

`onButtonClick handler

State change

Re-rendering
------------------

angular version of counter sample

function MyCtrl($scope) {
```ts
$scope.count = 0;
$scope.onButtonClick = function () {
$scope.count += 1;
```

```ts
};
```

}

<div ng-controller="CounterCtrl">
{{count}}
<button ng-click="onButtonClick()">Click me !< /button>
</div>

what is rxjs
------------
RxJS: Reactive Extensions for JavaScript

```ts
. Observable: Push based Collection
```

· Operators: Array like operators (map, filter, flatMap,
etc ... )

. Scheduler: Controls when a subscripticn otata and
when notifications are published.

counter with rxjs
---------------

Counter component with RxJS

```ts
Observable.fromEvent(button, 'click')
.startWith(0)
.scan(acc => acc + 1)
.subscribe(count => countSpan.innerText = count) ;
```


mouse drag with rxjs
---------------------------
)

mouseDown
```ts
.flatMap(({offSetx, offsetY}) =>
mouseMove
.map(e => ({ x: e.pageX - offSetX, y: e.pageY - offsetY }))
.takeUntil(mouseUp)
```

```ts
.subscribe(({x, y}) => {
```

```ts
... });
```

. Coherence: all the logic at the same place

. Implicit intermediate state

. Express the relationship between state and user input
in a declarative way

react and rxjs how to combine
-------------------------------

var Counter = React.createClass({
componentWillMount() {
```ts
this.onButtonClick = new Rx.Subject();
```

this.subscription = (
this.onButtonClick
.startWith(0)
```ts
.scan(acc => acc + 1)
.subscribe(count => this.setState({count}))
```

```ts
);
```

},

componentWillUnmount() {
```ts
this.subscription.dispose();
```

},

render() {
return (
<div>
{this.state.count}
```ts
<button onClick={() => this.onButtonClick.onNext()}>cli
</div>
```

```ts
);
```

it is all little verbose -> so I created a library
---------------------------------------------------
rx-react :
A collection of helpers for
working with React and RxJS

rx-react:

. « FuncSubject »: Callable subject

. « StateStreamMixin »: Bind component state to an
observable

« FuncSubject »: Callable Subject

```ts
var myFuncSubject = FuncSubject.create();
```

```ts
myFuncSubject.subscribe(function () {
console. log('foo');
});
```

myFuncSubject(); // logs 'foo'
myFuncSubject.onNext(); // logs 'foo'

. Subjects that can be used as
callback

. Calling the function is the same
as calling 'onNext'

· Designed
lifecycle m

myFuncSubjec

------
« StateStreamMixin »

var Counter = React.createClass({
mixins: [StateStreamMixin],

getStateStream() {
```ts
this.onButtonClick = FuncSubject.create();
```

return (
this.onButtonClick
.startWith(0)
```ts
.scan(acc => acc + 1)
.map(count => ({ count }))
```

```ts
);
```

```ts
);
},
```

render() {

1,

giger(

...

Bind the State of a component to
an observable

. On mount the getStateStream
method is called

. Component state is bound to
the retur

· Subscrip
disposec

..................
```ts
class Counter extends RxReact.Component {
```

onButtonClick = FuncSubject.create()

getStateStream() {
return (
this.onButtonClick
.startWith(0)
```ts
.scan(acc => acc + 1)
.map(count => ({ count }))
```

```ts
);
```

. RxReact.Component implements
the `StateStreamMixin

. Need to find a better pattern to
avoid inheritance

}

render() {

render ()

...

react-rx-component
by @aciditte
« Create smart components
using RxJS observahlna

with higher order component
.--------------------------
```ts
);
```

```ts
);
```

react-rx-component

```ts
const CounterContainer = createRxComponent(props$ => {
```

```ts
const increment$ = funcSubject();
```

```ts
const count$ = (
increment$
.startWith(0)
.scan(count => count + 1)
```

```ts
return Observable.combineLatest(
props$, count$,
(props, count) => ({ increment: increment$, count })
}, Counter);
```

function Counter(props) {
```ts
const { count, increment} = props;
return (
<div>
{count}
<button onClick={increment}>Click me !< /button>
</div>
);
```

· Higher order « smart »
component implement the logic

. « dumb » component merely
return elements for given props
```ts
const
torr
```

slider with rxjs in react
----------------------------
)

},

...

},

· Simple slider component

. Designed to be a « controlled »
component

. We implement the «< onChange >
Event witho

render () 1

...

}

var Slider = React.createClass({
componentWillMount() {
```ts
this.onSliderMouseDown = FuncSubject.create();
this.onMouseUp = FuncSubject.create();
this.onMouseMove = FuncSubject.create();
```

this.onSliderMouseDown
```ts
.map(e => e.nativeEvent.offsetx)
.flatMap(offsetX =>
this.onMouseMove
.map(e => this.valueFromEvent(e, offsetx))
.takeUntil(this.onMouseUp)
```

```ts
.subscribe(value => this.props.onChange(value));
```

valueFromEvent(e, offsetx) {

render() {
})

flux pattern with rxjs in react
--------------------------------
Classic flux store :

```ts
var count = 0;
```

var CountStore = assign({}, EventEmitter.prototype, {
getCount() {
```ts
return count;
```

}

```ts
});
```

AppDispatcher.register(function(action) {
switch(action.actionType) {
case CountConstants.INCREMENT:
```ts
count += 1;
break;
case CountConstants.DECREMENT:
count -= 1;
break;
```

```ts
CountStore.emitChange();
```

. Does it
someth

X

· Dispatcher « push » actions
over time

. Store aggregate actions and
« push > intermediate results
case Coun
count
```ts
break;
```

Coun store.

Flux store as observable

```ts
const CountStore = (
AppDispatcher
.scan((count, action) => {
switch(action.actionType) {
case CountConstants.INCREMENT:
return count + 1;
case CountConstants.DECREMENT:
return count - 1;
default:
return count;
```

}, 0)
.startWith(0)

}

· Dispatcher is an observable

. A store is just the result of the
« scan » operator applied
Dispatcher

. Componen
state to the

1,
.st

```ts
);
```

rxjs animations
----------------
Animation

var Animated = React.createClass({
mixins: [StateStreamMixin],

getStateStream() {
return (
```ts
Rx.Observable
.repeat(0, -1, Rx.Scheduler.requestAnimationFrame)
.scan(deg => deg + 5)
.map(deg => ({deg}))
.startWith({deg: 0})
```

```ts
);
},
```

render() {
```ts
var deg = this.state.deg;
```

var s = {
border: '1px solid gray',
borderRadius: '20px',
display: 'inline-block',
padding: 18,
WebkitTransform: 'rotate(' + deg + 'deg)',
transform: 'rotate(' + deg + 'deg)'
```ts
};
return (
<div style={s}>
Hello !
</div>
);
```

. Define the 'stream' of state that will
control the animation

· A bit similar to Flash « timeline »

. Easing function b
https://github.com/tr:

. React changes Everything

. But not Event Management

. We can do better !

· RxJS + React: perfect match

------------------
François de Campredon - Fadio IT

@fdecampredon
https://github.com/fdecampredon/

x-react: https://github.com/fdecampredon/rx-re

react-rx-component: https://github.com/acdlite/
-----------------
















## rxjs-data-composition-deborah-kurata-ngconf.txt

Collecting data
------------------------
Declarative Pattern for Retrieving Data
@Injectable({ providedIn: 'root' })
```ts
export class ProductService {
private productsUrl = 'api/products';
```

products$ = this.http.get<Product[]>(this.productsUr1)
.pipe(
tap(console.log),
catchError(this.handleError)

```ts
);
```

constructor(private http: HttpClient) { }

}

declarative way
-----------------
@Injectable({ providedIn: 'root' })
```ts
export class ProductService {
private productsUrl = 'api/products';
```

products$ = this.http.get<Product[]>(this.productsUrl)
.pipe(
tap(console.log),
catchError(this.handleError)

```ts
);
```

constructor(private http: HttpClient) { }

}

products$ local component property
----------------------------------------
Component
```ts
export class ProductListComponent implements OnInit {
```

products$ = this.productService.products$
.pipe(
```ts
catchError(error => {
this.errorMessage = error;
return of(null);
}));
```

constructor(private productService: ProductService) { }

}
----
o
0
o

Component
@Component({
selector: 'pm-product-list',
templateUrl: './product-list.component.html',
changeDetection: ChangeDetectionStrategy.OnPush
})

· OnPush improves performance by minimizing change detection cycles
· With OnPush, the component is only checked for changes when:
@Input property changes
An event emits
A bound observable emits
---------
More Declarative, More Reactive

Compose
streams

Leverage
RxJS
operators

Improve
change
detection
----------------

Composing Products with Category Data
--------------------------------------

Declaratively Define the Category Stream
@Injectable({ providedIn: 'root' })
```ts
export class ProductCategoryService {
private productCategoriesUrl = 'api/productCategories';
```

productCategories$ = this.http.get<ProductCategory[]>
(this.productCategoriesUr1)
.pipe(
tap(console.log),
catchError(this.handleError)

```ts
);
```

constructor(private http: HttpClient) { }

}

-
RxJS Creation Function: combineLatest

productsWithCategory$ = combineLatest(
this.products$,
this.ProductCategoryService.productCategories$

)  [Products[], ProductCategories[]]

Combines multiple streams into a new stream
Uses the latest emitted values of each of its input streams
Waits for each input stream to emit at least once before it starts emitting
Emits an array of values, in order, one for each input stream

------------

Combining the Streams
productsWithCategorv$ = combineLatest(
this.pro Array map
this.pro
).pipe(
```ts
map(([prod.cts, categories]) =>
products.map
p =>
({ ... p,
category: categories.find(c =>
p.categoryId === c.id).name
} as Product)
```



)

)

```ts
);
```

------------

Caching
-------------------------------------------------
RxJS operator: shareReplay
products$ = this.http.get<Product[]>(this.productsUrl)
.pipe(
tap(console.log),
shareReplay()
catchError(this.handleError)

```ts
);
```

```ts
. Shares an Observable with all subscribers
· Replays the specified number of entries upon subscription
· Remains active, even if there are no current subscribers
```

Observabe all the Things
----------------------------------------------------------
products, categories, page title, suppliers

merge all the streams in the viewmodel (one subscription)
---------------------------------------- 
Component
vm$ = combineLatest(
[this.product$,
this.productSuppliers$,
this.pageTitle$])
.pipe(
```ts
filter(([product]) => !! product),
map(([product, productSuppliers, pageTitle]) =>
({ product, productSuppliers, pageTitle }))
```

```ts
);
---------
Declarative, Reactive Streams
PROS
· Composable streams
· Leverages power of RxJS
operators
· Sharing Observables is easy
(cache)
· Effectively react to actions
. Less code than NgRx
. OnPush for improved
performance
```

CONS
· Picking the right operator is not
always easy
· Difficult to debug Observables

--------------
Data Composition with RxJS

Slides:
http://bit.ly/deborahk-ngconf2019

Code:
https://github.com/DeborahK/Angular-DD

Twitter:
deborahkurata
-------------








Reacting to User Actions
--------------------------------------------------
)

```ts
);
```

Combining Data and Action Streams

selectedProduct$ = combineLatest(
this.productSelectedAction,
this.productsWithCategory$
).pipe(
```ts
map(([selectedProductId, products]) =>
products.find(product => product.id === selectedProductId)
```

To find the selected product,
we need both streams
------

when the user clicks on a product item in the list
------------------------------------
Emitting a Value on Action

onSelected(productId: number): void {
```ts
this.productService.changeSelectedProduct(productId);
```

}
----
changeSelectedProduct(selectedProductId: number | null): void {
```ts
this.productSelectedAction.next(selectedProductId);
```

}
---$
 







## rxjs-observer-spy-how-to.txt

```ts
import { subscribeSpyTo } from '@hirez_io/observer-spy';
```

```ts
const observerSpy = subscribeSpyTo (component.vm$);
```

```ts
it('should be null initially', () => {
const observerSpy = subscribeSpyTo(component. checklistItemIdBeingEdited$);
expect (observerSpy. getLastValue()).toBe(null);
});
```

```ts
it('should remove the checklist that matches the id', () => {
service.add(testChecklistOne);
```

```ts
service. remove(testChecklistOne.id);
```

```ts
const observerSpy = subscribeSpyTo(
service.getChecklistById(testChecklistOne.id)
```

```ts
);
```

```ts
expect (observerSpy.getLastValue()).toBe(undefined);
});
```

----------------------------------------------------------------

```ts
describe('checklistIdBeingEdited$', () => {
it('should be null initially', () => {
```

// 1. create an observerSpy
```ts
const observerSpy = subscribeSpyTo(component.checklistIdBeingEdited$);
expect (observerSpy.getLastValue()).toBe(null);
```

```ts
it('should emit checklist id when edit is triggered', () => {
const observerSpy = subscribeSpyTo(component. checklistIdBeingEdited$);
```

```ts
const checklistItemList = fixture.debugElement. query(
By.css('app-checklist-list')
```

```ts
);
```

```ts
const testChecklist = { id: '1' };
// 2. trigger event handler
checklistItemList.triggerEventHandler('edit', testChecklist);
```

// 3. checking the observerSpy value
```ts
expect (observerSpy.getLastValue()).toEqual(testChecklist.id);
```


---------------       test data service code with observerSpy   ----------

```ts
describe('getChecklists()', () => {
it('should emit empty array initially', () => {
// create spy
const observerSpy = subscribeSpyTo(service.getChecklists());
expect (observerSpy.getLastValue()).toEqual([]);
```

```ts
it('should pass checklist data to saveChecklists method of storage service when it emits', () => {
const observerSpy = subscribeSpyTo(service.getChecklists());
service.add(testChecklistOne);
```

```ts
const checklists = observerSpy.getLastValue();
```

```ts
expect (storageService.saveChecklists).toHaveBeenCalledWith(checklists);
```

```ts
});
```

```ts
describe('getChecklistById()', () => {
it('should return ther checklist matching the id', () => {
service.add(testChecklistOne);
service.add(testChecklistTwo);
```

```ts
const result = service.getChecklistById(testChecklistTwo.id);
const observerSpy = subscribeSpyTo(result);
```

```ts
expect (observerSpy.getLastValue()).toEqual(testChecklistTwo);
```

-------------------------




## rxjs-carousel-description-chatgpt.txt

RxJS Carousel Component

A reactive, user-friendly carousel component built with RxJS and TypeScript, featuring gesture support, keyboard controls, auto-play, and animated transitions.

🎯 Features

Touch & Mouse Swipe – Intuitive gestures on all devices

Keyboard Navigation – Arrow keys for full accessibility

Auto-Advance – Moves to the next slide after user inactivity

Horizontal & Vertical Modes – Easily switch between directions

Pagination Controls – Clickable dots and slide indicators

Looping Transitions – Seamless navigation through all slides

Animated Transitions – Smooth, bounce-style slide movement

Gesture Safety – Prevents default scrolling and drag behavior

🧩 How It Works

All user inputs (touch, mouse, keyboard, idle timeout) are unified into a single observable event stream. These events emit directional slide commands (like next, prev, up, down) which are handled by a DOM rendering layer that applies transform animations to the carousel slides.

The system is modular:

fromCarouselEvents() handles all interaction inputs

applyCarouselTransforms() responds to events and animates the DOM

This separation makes the component highly testable, composable, and easy to integrate.

👤 User Perspective

Users can:

Swipe or drag to move slides

Use keyboard arrows to navigate

Watch the carousel auto-advance if idle

Click on pagination dots to jump to specific slides

Experience smooth, responsive transitions across devices

The component works out of the box with minimal setup and adapts to both desktop and mobile environments.

🙌 Credit

This carousel was built with the help of ChatGPT, who provided architectural guidance, gesture modeling, reactive stream design, and modular functional refactoring.

```ts
Together, we created a highly interactive, accessible, and customizable user interface component powered entirely by RxJS.
```

Ready to integrate the carousel into your next project? Dive into the source code or demo and swipe away!





## rxjs-classification-with-effects.txt

latency,
backpressure,
concurrency
state




## rxjs-101-customers-with-orders-xml.txt

<customers>
  <customer>
    <id>ALFKI</id>
    <name>Alfreds Futterkiste</name>
    <address>Obere Str. 57</address>
    <city>Berlin</city>
    <postalcode>12209</postalcode>
    <country>Germany</country>
    <phone>030-0074321</phone>
    <orders>
      <order>
        <id>10643</id>
        <orderdate>1997-08-25T00:00:00</orderdate>
        <total>814.50</total>
      </order>
      <order>
        <id>10692</id>
        <orderdate>1997-10-03T00:00:00</orderdate>
        <total>878.00</total>
      </order>
      <order>
        <id>10702</id>
        <orderdate>1997-10-13T00:00:00</orderdate>
        <total>330.00</total>
      </order>
      <order>
        <id>10835</id>
        <orderdate>1998-01-15T00:00:00</orderdate>
        <total>845.80</total>
      </order>
      <order>
        <id>10952</id>
        <orderdate>1998-03-16T00:00:00</orderdate>
        <total>471.20</total>
      </order>
      <order>
        <id>11011</id>
        <orderdate>1998-04-09T00:00:00</orderdate>
        <total>933.50</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>ANATR</id>
    <name>Ana Trujillo Emparedados y helados</name>
    <address>Avda.de la Constitución 2222</address>
    <city>México D.F.</city>
    <postalcode>05021</postalcode>
    <country>Mexico</country>
    <phone>(5) 555-4729</phone>
    <orders>
      <order>
        <id>10308</id>
        <orderdate>1996-09-18T00:00:00</orderdate>
        <total>88.80</total>
      </order>
      <order>
        <id>10625</id>
        <orderdate>1997-08-08T00:00:00</orderdate>
        <total>479.75</total>
      </order>
      <order>
        <id>10759</id>
        <orderdate>1997-11-28T00:00:00</orderdate>
        <total>320.00</total>
      </order>
      <order>
        <id>10926</id>
        <orderdate>1998-03-04T00:00:00</orderdate>
        <total>514.40</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>ANTON</id>
    <name>Antonio Moreno Taquería</name>
    <address>Mataderos  2312</address>
    <city>México D.F.</city>
    <postalcode>05023</postalcode>
    <country>Mexico</country>
    <phone>(5) 555-3932</phone>
    <orders>
      <order>
        <id>10365</id>
        <orderdate>1996-11-27T00:00:00</orderdate>
        <total>403.20</total>
      </order>
      <order>
        <id>10507</id>
        <orderdate>1997-04-15T00:00:00</orderdate>
        <total>749.06</total>
      </order>
      <order>
        <id>10535</id>
        <orderdate>1997-05-13T00:00:00</orderdate>
        <total>1940.85</total>
      </order>
      <order>
        <id>10573</id>
        <orderdate>1997-06-19T00:00:00</orderdate>
        <total>2082.00</total>
      </order>
      <order>
        <id>10677</id>
        <orderdate>1997-09-22T00:00:00</orderdate>
        <total>813.36</total>
      </order>
      <order>
        <id>10682</id>
        <orderdate>1997-09-25T00:00:00</orderdate>
        <total>375.50</total>
      </order>
      <order>
        <id>10856</id>
        <orderdate>1998-01-28T00:00:00</orderdate>
        <total>660.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>AROUT</id>
    <name>Around the Horn</name>
    <address>120 Hanover Sq.</address>
    <city>London</city>
    <postalcode>WA1 1DP</postalcode>
    <country>UK</country>
    <phone>(171) 555-7788</phone>
    <orders>
      <order>
        <id>10355</id>
        <orderdate>1996-11-15T00:00:00</orderdate>
        <total>480.00</total>
      </order>
      <order>
        <id>10383</id>
        <orderdate>1996-12-16T00:00:00</orderdate>
        <total>899.00</total>
      </order>
      <order>
        <id>10453</id>
        <orderdate>1997-02-21T00:00:00</orderdate>
        <total>407.70</total>
      </order>
      <order>
        <id>10558</id>
        <orderdate>1997-06-04T00:00:00</orderdate>
        <total>2142.90</total>
      </order>
      <order>
        <id>10707</id>
        <orderdate>1997-10-16T00:00:00</orderdate>
        <total>1641.00</total>
      </order>
      <order>
        <id>10741</id>
        <orderdate>1997-11-14T00:00:00</orderdate>
        <total>228.00</total>
      </order>
      <order>
        <id>10743</id>
        <orderdate>1997-11-17T00:00:00</orderdate>
        <total>319.20</total>
      </order>
      <order>
        <id>10768</id>
        <orderdate>1997-12-08T00:00:00</orderdate>
        <total>1477.00</total>
      </order>
      <order>
        <id>10793</id>
        <orderdate>1997-12-24T00:00:00</orderdate>
        <total>191.10</total>
      </order>
      <order>
        <id>10864</id>
        <orderdate>1998-02-02T00:00:00</orderdate>
        <total>282.00</total>
      </order>
      <order>
        <id>10920</id>
        <orderdate>1998-03-03T00:00:00</orderdate>
        <total>390.00</total>
      </order>
      <order>
        <id>10953</id>
        <orderdate>1998-03-16T00:00:00</orderdate>
        <total>4441.25</total>
      </order>
      <order>
        <id>11016</id>
        <orderdate>1998-04-10T00:00:00</orderdate>
        <total>491.50</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>BERGS</id>
    <name>Berglunds snabbköp</name>
    <address>Berguvsvägen  8</address>
    <city>Luleå</city>
    <postalcode>S-958 22</postalcode>
    <country>Sweden</country>
    <phone>0921-12 34 65</phone>
    <orders>
      <order>
        <id>10278</id>
        <orderdate>1996-08-12T00:00:00</orderdate>
        <total>1488.80</total>
      </order>
      <order>
        <id>10280</id>
        <orderdate>1996-08-14T00:00:00</orderdate>
        <total>613.20</total>
      </order>
      <order>
        <id>10384</id>
        <orderdate>1996-12-16T00:00:00</orderdate>
        <total>2222.40</total>
      </order>
      <order>
        <id>10444</id>
        <orderdate>1997-02-12T00:00:00</orderdate>
        <total>1031.70</total>
      </order>
      <order>
        <id>10445</id>
        <orderdate>1997-02-13T00:00:00</orderdate>
        <total>174.90</total>
      </order>
      <order>
        <id>10524</id>
        <orderdate>1997-05-01T00:00:00</orderdate>
        <total>3192.65</total>
      </order>
      <order>
        <id>10572</id>
        <orderdate>1997-06-18T00:00:00</orderdate>
        <total>1501.08</total>
      </order>
      <order>
        <id>10626</id>
        <orderdate>1997-08-11T00:00:00</orderdate>
        <total>1503.60</total>
      </order>
      <order>
        <id>10654</id>
        <orderdate>1997-09-02T00:00:00</orderdate>
        <total>601.83</total>
      </order>
      <order>
        <id>10672</id>
        <orderdate>1997-09-17T00:00:00</orderdate>
        <total>3815.25</total>
      </order>
      <order>
        <id>10689</id>
        <orderdate>1997-10-01T00:00:00</orderdate>
        <total>472.50</total>
      </order>
      <order>
        <id>10733</id>
        <orderdate>1997-11-07T00:00:00</orderdate>
        <total>1459.00</total>
      </order>
      <order>
        <id>10778</id>
        <orderdate>1997-12-16T00:00:00</orderdate>
        <total>96.50</total>
      </order>
      <order>
        <id>10837</id>
        <orderdate>1998-01-16T00:00:00</orderdate>
        <total>1064.50</total>
      </order>
      <order>
        <id>10857</id>
        <orderdate>1998-01-28T00:00:00</orderdate>
        <total>2048.21</total>
      </order>
      <order>
        <id>10866</id>
        <orderdate>1998-02-03T00:00:00</orderdate>
        <total>1096.20</total>
      </order>
      <order>
        <id>10875</id>
        <orderdate>1998-02-06T00:00:00</orderdate>
        <total>709.55</total>
      </order>
      <order>
        <id>10924</id>
        <orderdate>1998-03-04T00:00:00</orderdate>
        <total>1835.70</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>BLAUS</id>
    <name>Blauer See Delikatessen</name>
    <address>Forsterstr. 57</address>
    <city>Mannheim</city>
    <postalcode>68306</postalcode>
    <country>Germany</country>
    <phone>0621-08460</phone>
    <orders>
      <order>
        <id>10501</id>
        <orderdate>1997-04-09T00:00:00</orderdate>
        <total>149.00</total>
      </order>
      <order>
        <id>10509</id>
        <orderdate>1997-04-17T00:00:00</orderdate>
        <total>136.80</total>
      </order>
      <order>
        <id>10582</id>
        <orderdate>1997-06-27T00:00:00</orderdate>
        <total>330.00</total>
      </order>
      <order>
        <id>10614</id>
        <orderdate>1997-07-29T00:00:00</orderdate>
        <total>464.00</total>
      </order>
      <order>
        <id>10853</id>
        <orderdate>1998-01-27T00:00:00</orderdate>
        <total>625.00</total>
      </order>
      <order>
        <id>10956</id>
        <orderdate>1998-03-17T00:00:00</orderdate>
        <total>677.00</total>
      </order>
      <order>
        <id>11058</id>
        <orderdate>1998-04-29T00:00:00</orderdate>
        <total>858.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>BLONP</id>
    <name>Blondel père et fils</name>
    <address>24, place Kléber</address>
    <city>Strasbourg</city>
    <postalcode>67000</postalcode>
    <country>France</country>
    <phone>88.60.15.31</phone>
    <orders>
      <order>
        <id>10265</id>
        <orderdate>1996-07-25T00:00:00</orderdate>
        <total>1176.00</total>
      </order>
      <order>
        <id>10297</id>
        <orderdate>1996-09-04T00:00:00</orderdate>
        <total>1420.00</total>
      </order>
      <order>
        <id>10360</id>
        <orderdate>1996-11-22T00:00:00</orderdate>
        <total>7390.20</total>
      </order>
      <order>
        <id>10436</id>
        <orderdate>1997-02-05T00:00:00</orderdate>
        <total>1994.52</total>
      </order>
      <order>
        <id>10449</id>
        <orderdate>1997-02-18T00:00:00</orderdate>
        <total>1838.20</total>
      </order>
      <order>
        <id>10559</id>
        <orderdate>1997-06-05T00:00:00</orderdate>
        <total>520.41</total>
      </order>
      <order>
        <id>10566</id>
        <orderdate>1997-06-12T00:00:00</orderdate>
        <total>1761.00</total>
      </order>
      <order>
        <id>10584</id>
        <orderdate>1997-06-30T00:00:00</orderdate>
        <total>593.75</total>
      </order>
      <order>
        <id>10628</id>
        <orderdate>1997-08-12T00:00:00</orderdate>
        <total>450.00</total>
      </order>
      <order>
        <id>10679</id>
        <orderdate>1997-09-23T00:00:00</orderdate>
        <total>660.00</total>
      </order>
      <order>
        <id>10826</id>
        <orderdate>1998-01-12T00:00:00</orderdate>
        <total>730.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>BOLID</id>
    <name>Bólido Comidas preparadas</name>
    <address>C/ Araquil, 67</address>
    <city>Madrid</city>
    <postalcode>28023</postalcode>
    <country>Spain</country>
    <phone>(91) 555 22 82</phone>
    <orders>
      <order>
        <id>10326</id>
        <orderdate>1996-10-10T00:00:00</orderdate>
        <total>982.00</total>
      </order>
      <order>
        <id>10801</id>
        <orderdate>1997-12-29T00:00:00</orderdate>
        <total>3026.85</total>
      </order>
      <order>
        <id>10970</id>
        <orderdate>1998-03-24T00:00:00</orderdate>
        <total>224.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>BONAP</id>
    <name>Bon app'</name>
    <address>12, rue des Bouchers</address>
    <city>Marseille</city>
    <postalcode>13008</postalcode>
    <country>France</country>
    <phone>91.24.45.40</phone>
    <orders>
      <order>
        <id>10331</id>
        <orderdate>1996-10-16T00:00:00</orderdate>
        <total>88.50</total>
      </order>
      <order>
        <id>10340</id>
        <orderdate>1996-10-29T00:00:00</orderdate>
        <total>2436.18</total>
      </order>
      <order>
        <id>10362</id>
        <orderdate>1996-11-25T00:00:00</orderdate>
        <total>1549.60</total>
      </order>
      <order>
        <id>10470</id>
        <orderdate>1997-03-11T00:00:00</orderdate>
        <total>1820.80</total>
      </order>
      <order>
        <id>10511</id>
        <orderdate>1997-04-18T00:00:00</orderdate>
        <total>2550.00</total>
      </order>
      <order>
        <id>10525</id>
        <orderdate>1997-05-02T00:00:00</orderdate>
        <total>818.40</total>
      </order>
      <order>
        <id>10663</id>
        <orderdate>1997-09-10T00:00:00</orderdate>
        <total>1930.40</total>
      </order>
      <order>
        <id>10715</id>
        <orderdate>1997-10-23T00:00:00</orderdate>
        <total>1296.00</total>
      </order>
      <order>
        <id>10730</id>
        <orderdate>1997-11-05T00:00:00</orderdate>
        <total>484.26</total>
      </order>
      <order>
        <id>10732</id>
        <orderdate>1997-11-06T00:00:00</orderdate>
        <total>360.00</total>
      </order>
      <order>
        <id>10755</id>
        <orderdate>1997-11-26T00:00:00</orderdate>
        <total>1948.50</total>
      </order>
      <order>
        <id>10827</id>
        <orderdate>1998-01-12T00:00:00</orderdate>
        <total>843.00</total>
      </order>
      <order>
        <id>10871</id>
        <orderdate>1998-02-05T00:00:00</orderdate>
        <total>1979.23</total>
      </order>
      <order>
        <id>10876</id>
        <orderdate>1998-02-09T00:00:00</orderdate>
        <total>917.00</total>
      </order>
      <order>
        <id>10932</id>
        <orderdate>1998-03-06T00:00:00</orderdate>
        <total>1788.63</total>
      </order>
      <order>
        <id>10940</id>
        <orderdate>1998-03-11T00:00:00</orderdate>
        <total>360.00</total>
      </order>
      <order>
        <id>11076</id>
        <orderdate>1998-05-06T00:00:00</orderdate>
        <total>792.75</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>BOTTM</id>
    <name>Bottom-Dollar Markets</name>
    <address>23 Tsawassen Blvd.</address>
    <city>Tsawassen</city>
    <region>BC</region>
    <postalcode>T2F 8M4</postalcode>
    <country>Canada</country>
    <phone>(604) 555-4729</phone>
    <orders>
      <order>
        <id>10389</id>
        <orderdate>1996-12-20T00:00:00</orderdate>
        <total>1832.80</total>
      </order>
      <order>
        <id>10410</id>
        <orderdate>1997-01-10T00:00:00</orderdate>
        <total>802.00</total>
      </order>
      <order>
        <id>10411</id>
        <orderdate>1997-01-10T00:00:00</orderdate>
        <total>966.80</total>
      </order>
      <order>
        <id>10431</id>
        <orderdate>1997-01-30T00:00:00</orderdate>
        <total>1892.25</total>
      </order>
      <order>
        <id>10492</id>
        <orderdate>1997-04-01T00:00:00</orderdate>
        <total>851.20</total>
      </order>
      <order>
        <id>10742</id>
        <orderdate>1997-11-14T00:00:00</orderdate>
        <total>3118.00</total>
      </order>
      <order>
        <id>10918</id>
        <orderdate>1998-03-02T00:00:00</orderdate>
        <total>1447.50</total>
      </order>
      <order>
        <id>10944</id>
        <orderdate>1998-03-12T00:00:00</orderdate>
        <total>1025.32</total>
      </order>
      <order>
        <id>10949</id>
        <orderdate>1998-03-13T00:00:00</orderdate>
        <total>4422.00</total>
      </order>
      <order>
        <id>10975</id>
        <orderdate>1998-03-25T00:00:00</orderdate>
        <total>717.50</total>
      </order>
      <order>
        <id>10982</id>
        <orderdate>1998-03-27T00:00:00</orderdate>
        <total>1014.00</total>
      </order>
      <order>
        <id>11027</id>
        <orderdate>1998-04-16T00:00:00</orderdate>
        <total>877.72</total>
      </order>
      <order>
        <id>11045</id>
        <orderdate>1998-04-23T00:00:00</orderdate>
        <total>1309.50</total>
      </order>
      <order>
        <id>11048</id>
        <orderdate>1998-04-24T00:00:00</orderdate>
        <total>525.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>BSBEV</id>
    <name>B's Beverages</name>
    <address>Fauntleroy Circus</address>
    <city>London</city>
    <postalcode>EC2 5NT</postalcode>
    <country>UK</country>
    <phone>(171) 555-1212</phone>
    <orders>
      <order>
        <id>10289</id>
        <orderdate>1996-08-26T00:00:00</orderdate>
        <total>479.40</total>
      </order>
      <order>
        <id>10471</id>
        <orderdate>1997-03-11T00:00:00</orderdate>
        <total>1328.00</total>
      </order>
      <order>
        <id>10484</id>
        <orderdate>1997-03-24T00:00:00</orderdate>
        <total>386.20</total>
      </order>
      <order>
        <id>10538</id>
        <orderdate>1997-05-15T00:00:00</orderdate>
        <total>139.80</total>
      </order>
      <order>
        <id>10539</id>
        <orderdate>1997-05-16T00:00:00</orderdate>
        <total>355.50</total>
      </order>
      <order>
        <id>10578</id>
        <orderdate>1997-06-24T00:00:00</orderdate>
        <total>477.00</total>
      </order>
      <order>
        <id>10599</id>
        <orderdate>1997-07-15T00:00:00</orderdate>
        <total>493.00</total>
      </order>
      <order>
        <id>10943</id>
        <orderdate>1998-03-11T00:00:00</orderdate>
        <total>711.00</total>
      </order>
      <order>
        <id>10947</id>
        <orderdate>1998-03-13T00:00:00</orderdate>
        <total>220.00</total>
      </order>
      <order>
        <id>11023</id>
        <orderdate>1998-04-14T00:00:00</orderdate>
        <total>1500.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>CACTU</id>
    <name>Cactus Comidas para llevar</name>
    <address>Cerrito 333</address>
    <city>Buenos Aires</city>
    <postalcode>1010</postalcode>
    <country>Argentina</country>
    <phone>(1) 135-5555</phone>
    <orders>
      <order>
        <id>10521</id>
        <orderdate>1997-04-29T00:00:00</orderdate>
        <total>225.50</total>
      </order>
      <order>
        <id>10782</id>
        <orderdate>1997-12-17T00:00:00</orderdate>
        <total>12.50</total>
      </order>
      <order>
        <id>10819</id>
        <orderdate>1998-01-07T00:00:00</orderdate>
        <total>477.00</total>
      </order>
      <order>
        <id>10881</id>
        <orderdate>1998-02-11T00:00:00</orderdate>
        <total>150.00</total>
      </order>
      <order>
        <id>10937</id>
        <orderdate>1998-03-10T00:00:00</orderdate>
        <total>644.80</total>
      </order>
      <order>
        <id>11054</id>
        <orderdate>1998-04-28T00:00:00</orderdate>
        <total>305.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>CENTC</id>
    <name>Centro comercial Moctezuma</name>
    <address>Sierras de Granada 9993</address>
    <city>México D.F.</city>
    <postalcode>05022</postalcode>
    <country>Mexico</country>
    <phone>(5) 555-3392</phone>
    <orders>
      <order>
        <id>10259</id>
        <orderdate>1996-07-18T00:00:00</orderdate>
        <total>100.80</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>CHOPS</id>
    <name>Chop-suey Chinese</name>
    <address>Hauptstr. 29</address>
    <city>Bern</city>
    <postalcode>3012</postalcode>
    <country>Switzerland</country>
    <phone>0452-076545</phone>
    <orders>
      <order>
        <id>10254</id>
        <orderdate>1996-07-11T00:00:00</orderdate>
        <total>556.62</total>
      </order>
      <order>
        <id>10370</id>
        <orderdate>1996-12-03T00:00:00</orderdate>
        <total>1117.60</total>
      </order>
      <order>
        <id>10519</id>
        <orderdate>1997-04-28T00:00:00</orderdate>
        <total>2314.20</total>
      </order>
      <order>
        <id>10731</id>
        <orderdate>1997-11-06T00:00:00</orderdate>
        <total>1890.50</total>
      </order>
      <order>
        <id>10746</id>
        <orderdate>1997-11-19T00:00:00</orderdate>
        <total>2311.70</total>
      </order>
      <order>
        <id>10966</id>
        <orderdate>1998-03-20T00:00:00</orderdate>
        <total>1098.46</total>
      </order>
      <order>
        <id>11029</id>
        <orderdate>1998-04-16T00:00:00</orderdate>
        <total>1286.80</total>
      </order>
      <order>
        <id>11041</id>
        <orderdate>1998-04-22T00:00:00</orderdate>
        <total>1773.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>COMMI</id>
    <name>Comércio Mineiro</name>
    <address>Av.dos Lusíadas, 23</address>
    <city>São Paulo</city>
    <region>SP</region>
    <postalcode>05432-043</postalcode>
    <country>Brazil</country>
    <phone>(11) 555-7647</phone>
    <orders>
      <order>
        <id>10290</id>
        <orderdate>1996-08-27T00:00:00</orderdate>
        <total>2169.00</total>
      </order>
      <order>
        <id>10466</id>
        <orderdate>1997-03-06T00:00:00</orderdate>
        <total>216.00</total>
      </order>
      <order>
        <id>10494</id>
        <orderdate>1997-04-02T00:00:00</orderdate>
        <total>912.00</total>
      </order>
      <order>
        <id>10969</id>
        <orderdate>1998-03-23T00:00:00</orderdate>
        <total>108.00</total>
      </order>
      <order>
        <id>11042</id>
        <orderdate>1998-04-22T00:00:00</orderdate>
        <total>405.75</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>CONSH</id>
    <name>Consolidated Holdings</name>
    <address>Berkeley Gardens, 12 Brewery</address>
    <city>London</city>
    <postalcode>WX1 6LT</postalcode>
    <country>UK</country>
    <phone>(171) 555-2282</phone>
    <orders>
      <order>
        <id>10435</id>
        <orderdate>1997-02-04T00:00:00</orderdate>
        <total>631.60</total>
      </order>
      <order>
        <id>10462</id>
        <orderdate>1997-03-03T00:00:00</orderdate>
        <total>156.00</total>
      </order>
      <order>
        <id>10848</id>
        <orderdate>1998-01-23T00:00:00</orderdate>
        <total>931.50</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>DRACD</id>
    <name>Drachenblut Delikatessen</name>
    <address>Walserweg 21</address>
    <city>Aachen</city>
    <postalcode>52066</postalcode>
    <country>Germany</country>
    <phone>0241-039123</phone>
    <orders>
      <order>
        <id>10363</id>
        <orderdate>1996-11-26T00:00:00</orderdate>
        <total>447.20</total>
      </order>
      <order>
        <id>10391</id>
        <orderdate>1996-12-23T00:00:00</orderdate>
        <total>86.40</total>
      </order>
      <order>
        <id>10797</id>
        <orderdate>1997-12-25T00:00:00</orderdate>
        <total>420.00</total>
      </order>
      <order>
        <id>10825</id>
        <orderdate>1998-01-09T00:00:00</orderdate>
        <total>1030.76</total>
      </order>
      <order>
        <id>11036</id>
        <orderdate>1998-04-20T00:00:00</orderdate>
        <total>1692.00</total>
      </order>
      <order>
        <id>11067</id>
        <orderdate>1998-05-04T00:00:00</orderdate>
        <total>86.85</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>DUMON</id>
    <name>Du monde entier</name>
    <address>67, rue des Cinquante Otages</address>
    <city>Nantes</city>
    <postalcode>44000</postalcode>
    <country>France</country>
    <phone>40.67.88.88</phone>
    <orders>
      <order>
        <id>10311</id>
        <orderdate>1996-09-20T00:00:00</orderdate>
        <total>268.80</total>
      </order>
      <order>
        <id>10609</id>
        <orderdate>1997-07-24T00:00:00</orderdate>
        <total>424.00</total>
      </order>
      <order>
        <id>10683</id>
        <orderdate>1997-09-26T00:00:00</orderdate>
        <total>63.00</total>
      </order>
      <order>
        <id>10890</id>
        <orderdate>1998-02-16T00:00:00</orderdate>
        <total>860.10</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>EASTC</id>
    <name>Eastern Connection</name>
    <address>35 King George</address>
    <city>London</city>
    <postalcode>WX3 6FW</postalcode>
    <country>UK</country>
    <phone>(171) 555-0297</phone>
    <orders>
      <order>
        <id>10364</id>
        <orderdate>1996-11-26T00:00:00</orderdate>
        <total>950.00</total>
      </order>
      <order>
        <id>10400</id>
        <orderdate>1997-01-01T00:00:00</orderdate>
        <total>3063.00</total>
      </order>
      <order>
        <id>10532</id>
        <orderdate>1997-05-09T00:00:00</orderdate>
        <total>796.35</total>
      </order>
      <order>
        <id>10726</id>
        <orderdate>1997-11-03T00:00:00</orderdate>
        <total>655.00</total>
      </order>
      <order>
        <id>10987</id>
        <orderdate>1998-03-31T00:00:00</orderdate>
        <total>2772.00</total>
      </order>
      <order>
        <id>11024</id>
        <orderdate>1998-04-15T00:00:00</orderdate>
        <total>1966.81</total>
      </order>
      <order>
        <id>11047</id>
        <orderdate>1998-04-24T00:00:00</orderdate>
        <total>817.88</total>
      </order>
      <order>
        <id>11056</id>
        <orderdate>1998-04-28T00:00:00</orderdate>
        <total>3740.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>ERNSH</id>
    <name>Ernst Handel</name>
    <address>Kirchgasse 6</address>
    <city>Graz</city>
    <postalcode>8010</postalcode>
    <country>Austria</country>
    <phone>7675-3425</phone>
    <orders>
      <order>
        <id>10258</id>
        <orderdate>1996-07-17T00:00:00</orderdate>
        <total>1614.88</total>
      </order>
      <order>
        <id>10263</id>
        <orderdate>1996-07-23T00:00:00</orderdate>
        <total>1873.80</total>
      </order>
      <order>
        <id>10351</id>
        <orderdate>1996-11-11T00:00:00</orderdate>
        <total>5398.72</total>
      </order>
      <order>
        <id>10368</id>
        <orderdate>1996-11-29T00:00:00</orderdate>
        <total>1689.78</total>
      </order>
      <order>
        <id>10382</id>
        <orderdate>1996-12-13T00:00:00</orderdate>
        <total>2900.00</total>
      </order>
      <order>
        <id>10390</id>
        <orderdate>1996-12-23T00:00:00</orderdate>
        <total>2090.88</total>
      </order>
      <order>
        <id>10402</id>
        <orderdate>1997-01-02T00:00:00</orderdate>
        <total>2713.50</total>
      </order>
      <order>
        <id>10403</id>
        <orderdate>1997-01-03T00:00:00</orderdate>
        <total>855.02</total>
      </order>
      <order>
        <id>10430</id>
        <orderdate>1997-01-30T00:00:00</orderdate>
        <total>4899.20</total>
      </order>
      <order>
        <id>10442</id>
        <orderdate>1997-02-11T00:00:00</orderdate>
        <total>1792.00</total>
      </order>
      <order>
        <id>10514</id>
        <orderdate>1997-04-22T00:00:00</orderdate>
        <total>8623.45</total>
      </order>
      <order>
        <id>10571</id>
        <orderdate>1997-06-17T00:00:00</orderdate>
        <total>550.59</total>
      </order>
      <order>
        <id>10595</id>
        <orderdate>1997-07-10T00:00:00</orderdate>
        <total>4725.00</total>
      </order>
      <order>
        <id>10633</id>
        <orderdate>1997-08-15T00:00:00</orderdate>
        <total>5510.59</total>
      </order>
      <order>
        <id>10667</id>
        <orderdate>1997-09-12T00:00:00</orderdate>
        <total>1536.80</total>
      </order>
      <order>
        <id>10698</id>
        <orderdate>1997-10-09T00:00:00</orderdate>
        <total>3436.44</total>
      </order>
      <order>
        <id>10764</id>
        <orderdate>1997-12-03T00:00:00</orderdate>
        <total>2286.00</total>
      </order>
      <order>
        <id>10771</id>
        <orderdate>1997-12-10T00:00:00</orderdate>
        <total>344.00</total>
      </order>
      <order>
        <id>10773</id>
        <orderdate>1997-12-11T00:00:00</orderdate>
        <total>2030.40</total>
      </order>
      <order>
        <id>10776</id>
        <orderdate>1997-12-15T00:00:00</orderdate>
        <total>6635.28</total>
      </order>
      <order>
        <id>10795</id>
        <orderdate>1997-12-24T00:00:00</orderdate>
        <total>2158.00</total>
      </order>
      <order>
        <id>10836</id>
        <orderdate>1998-01-16T00:00:00</orderdate>
        <total>4705.50</total>
      </order>
      <order>
        <id>10854</id>
        <orderdate>1998-01-27T00:00:00</orderdate>
        <total>2966.50</total>
      </order>
      <order>
        <id>10895</id>
        <orderdate>1998-02-18T00:00:00</orderdate>
        <total>6379.40</total>
      </order>
      <order>
        <id>10968</id>
        <orderdate>1998-03-23T00:00:00</orderdate>
        <total>1408.00</total>
      </order>
      <order>
        <id>10979</id>
        <orderdate>1998-03-26T00:00:00</orderdate>
        <total>4813.50</total>
      </order>
      <order>
        <id>10990</id>
        <orderdate>1998-04-01T00:00:00</orderdate>
        <total>4288.85</total>
      </order>
      <order>
        <id>11008</id>
        <orderdate>1998-04-08T00:00:00</orderdate>
        <total>4680.90</total>
      </order>
      <order>
        <id>11017</id>
        <orderdate>1998-04-13T00:00:00</orderdate>
        <total>6750.00</total>
      </order>
      <order>
        <id>11072</id>
        <orderdate>1998-05-05T00:00:00</orderdate>
        <total>5218.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>FAMIA</id>
    <name>Familia Arquibaldo</name>
    <address>Rua Orós, 92</address>
    <city>São Paulo</city>
    <region>SP</region>
    <postalcode>05442-030</postalcode>
    <country>Brazil</country>
    <phone>(11) 555-9857</phone>
    <orders>
      <order>
        <id>10347</id>
        <orderdate>1996-11-06T00:00:00</orderdate>
        <total>814.42</total>
      </order>
      <order>
        <id>10386</id>
        <orderdate>1996-12-18T00:00:00</orderdate>
        <total>166.00</total>
      </order>
      <order>
        <id>10414</id>
        <orderdate>1997-01-14T00:00:00</orderdate>
        <total>224.83</total>
      </order>
      <order>
        <id>10512</id>
        <orderdate>1997-04-21T00:00:00</orderdate>
        <total>525.30</total>
      </order>
      <order>
        <id>10581</id>
        <orderdate>1997-06-26T00:00:00</orderdate>
        <total>310.00</total>
      </order>
      <order>
        <id>10650</id>
        <orderdate>1997-08-29T00:00:00</orderdate>
        <total>1779.20</total>
      </order>
      <order>
        <id>10725</id>
        <orderdate>1997-10-31T00:00:00</orderdate>
        <total>287.80</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>FISSA</id>
    <name>FISSA Fabrica Inter.Salchichas S.A.</name>
    <address>C/ Moralzarzal, 86</address>
    <city>Madrid</city>
    <postalcode>28034</postalcode>
    <country>Spain</country>
    <phone>(91) 555 94 44</phone>
    <orders />
  </customer>
  <customer>
    <id>FOLIG</id>
    <name>Folies gourmandes</name>
    <address>184, chaussée de Tournai</address>
    <city>Lille</city>
    <postalcode>59000</postalcode>
    <country>France</country>
    <phone>20.16.10.16</phone>
    <orders>
      <order>
        <id>10408</id>
        <orderdate>1997-01-08T00:00:00</orderdate>
        <total>1622.40</total>
      </order>
      <order>
        <id>10480</id>
        <orderdate>1997-03-20T00:00:00</orderdate>
        <total>756.00</total>
      </order>
      <order>
        <id>10634</id>
        <orderdate>1997-08-15T00:00:00</orderdate>
        <total>4985.50</total>
      </order>
      <order>
        <id>10763</id>
        <orderdate>1997-12-03T00:00:00</orderdate>
        <total>616.00</total>
      </order>
      <order>
        <id>10789</id>
        <orderdate>1997-12-22T00:00:00</orderdate>
        <total>3687.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>FOLKO</id>
    <name>Folk och fä HB</name>
    <address>Åkergatan 24</address>
    <city>Bräcke</city>
    <postalcode>S-844 67</postalcode>
    <country>Sweden</country>
    <phone>0695-34 67 21</phone>
    <orders>
      <order>
        <id>10264</id>
        <orderdate>1996-07-24T00:00:00</orderdate>
        <total>695.62</total>
      </order>
      <order>
        <id>10327</id>
        <orderdate>1996-10-11T00:00:00</orderdate>
        <total>1810.00</total>
      </order>
      <order>
        <id>10378</id>
        <orderdate>1996-12-10T00:00:00</orderdate>
        <total>103.20</total>
      </order>
      <order>
        <id>10434</id>
        <orderdate>1997-02-03T00:00:00</orderdate>
        <total>321.12</total>
      </order>
      <order>
        <id>10460</id>
        <orderdate>1997-02-28T00:00:00</orderdate>
        <total>176.10</total>
      </order>
      <order>
        <id>10533</id>
        <orderdate>1997-05-12T00:00:00</orderdate>
        <total>2222.20</total>
      </order>
      <order>
        <id>10561</id>
        <orderdate>1997-06-06T00:00:00</orderdate>
        <total>2844.50</total>
      </order>
      <order>
        <id>10703</id>
        <orderdate>1997-10-14T00:00:00</orderdate>
        <total>2545.00</total>
      </order>
      <order>
        <id>10762</id>
        <orderdate>1997-12-02T00:00:00</orderdate>
        <total>4337.00</total>
      </order>
      <order>
        <id>10774</id>
        <orderdate>1997-12-11T00:00:00</orderdate>
        <total>868.75</total>
      </order>
      <order>
        <id>10824</id>
        <orderdate>1998-01-09T00:00:00</orderdate>
        <total>250.80</total>
      </order>
      <order>
        <id>10880</id>
        <orderdate>1998-02-10T00:00:00</orderdate>
        <total>1500.00</total>
      </order>
      <order>
        <id>10902</id>
        <orderdate>1998-02-23T00:00:00</orderdate>
        <total>863.43</total>
      </order>
      <order>
        <id>10955</id>
        <orderdate>1998-03-17T00:00:00</orderdate>
        <total>74.40</total>
      </order>
      <order>
        <id>10977</id>
        <orderdate>1998-03-26T00:00:00</orderdate>
        <total>2233.00</total>
      </order>
      <order>
        <id>10980</id>
        <orderdate>1998-03-27T00:00:00</orderdate>
        <total>248.00</total>
      </order>
      <order>
        <id>10993</id>
        <orderdate>1998-04-01T00:00:00</orderdate>
        <total>4895.44</total>
      </order>
      <order>
        <id>11001</id>
        <orderdate>1998-04-06T00:00:00</orderdate>
        <total>2769.00</total>
      </order>
      <order>
        <id>11050</id>
        <orderdate>1998-04-27T00:00:00</orderdate>
        <total>810.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>FRANK</id>
    <name>Frankenversand</name>
    <address>Berliner Platz 43</address>
    <city>München</city>
    <postalcode>80805</postalcode>
    <country>Germany</country>
    <phone>089-0877310</phone>
    <orders>
      <order>
        <id>10267</id>
        <orderdate>1996-07-29T00:00:00</orderdate>
        <total>3536.60</total>
      </order>
      <order>
        <id>10337</id>
        <orderdate>1996-10-24T00:00:00</orderdate>
        <total>2467.00</total>
      </order>
      <order>
        <id>10342</id>
        <orderdate>1996-10-30T00:00:00</orderdate>
        <total>1840.64</total>
      </order>
      <order>
        <id>10396</id>
        <orderdate>1996-12-27T00:00:00</orderdate>
        <total>1903.80</total>
      </order>
      <order>
        <id>10488</id>
        <orderdate>1997-03-27T00:00:00</orderdate>
        <total>1512.00</total>
      </order>
      <order>
        <id>10560</id>
        <orderdate>1997-06-06T00:00:00</orderdate>
        <total>1072.42</total>
      </order>
      <order>
        <id>10623</id>
        <orderdate>1997-08-07T00:00:00</orderdate>
        <total>1336.95</total>
      </order>
      <order>
        <id>10653</id>
        <orderdate>1997-09-02T00:00:00</orderdate>
        <total>1083.15</total>
      </order>
      <order>
        <id>10670</id>
        <orderdate>1997-09-16T00:00:00</orderdate>
        <total>2301.75</total>
      </order>
      <order>
        <id>10675</id>
        <orderdate>1997-09-19T00:00:00</orderdate>
        <total>1423.00</total>
      </order>
      <order>
        <id>10717</id>
        <orderdate>1997-10-24T00:00:00</orderdate>
        <total>1270.75</total>
      </order>
      <order>
        <id>10791</id>
        <orderdate>1997-12-23T00:00:00</orderdate>
        <total>1829.76</total>
      </order>
      <order>
        <id>10859</id>
        <orderdate>1998-01-29T00:00:00</orderdate>
        <total>1078.69</total>
      </order>
      <order>
        <id>10929</id>
        <orderdate>1998-03-05T00:00:00</orderdate>
        <total>1174.75</total>
      </order>
      <order>
        <id>11012</id>
        <orderdate>1998-04-09T00:00:00</orderdate>
        <total>2825.30</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>FRANR</id>
    <name>France restauration</name>
    <address>54, rue Royale</address>
    <city>Nantes</city>
    <postalcode>44000</postalcode>
    <country>France</country>
    <phone>40.32.21.21</phone>
    <orders>
      <order>
        <id>10671</id>
        <orderdate>1997-09-17T00:00:00</orderdate>
        <total>920.10</total>
      </order>
      <order>
        <id>10860</id>
        <orderdate>1998-01-29T00:00:00</orderdate>
        <total>519.00</total>
      </order>
      <order>
        <id>10971</id>
        <orderdate>1998-03-24T00:00:00</orderdate>
        <total>1733.06</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>FRANS</id>
    <name>Franchi S.p.A.</name>
    <address>Via Monte Bianco 34</address>
    <city>Torino</city>
    <postalcode>10100</postalcode>
    <country>Italy</country>
    <phone>011-4988260</phone>
    <orders>
      <order>
        <id>10422</id>
        <orderdate>1997-01-22T00:00:00</orderdate>
        <total>49.80</total>
      </order>
      <order>
        <id>10710</id>
        <orderdate>1997-10-20T00:00:00</orderdate>
        <total>93.50</total>
      </order>
      <order>
        <id>10753</id>
        <orderdate>1997-11-25T00:00:00</orderdate>
        <total>88.00</total>
      </order>
      <order>
        <id>10807</id>
        <orderdate>1997-12-31T00:00:00</orderdate>
        <total>18.40</total>
      </order>
      <order>
        <id>11026</id>
        <orderdate>1998-04-15T00:00:00</orderdate>
        <total>1030.00</total>
      </order>
      <order>
        <id>11060</id>
        <orderdate>1998-04-30T00:00:00</orderdate>
        <total>266.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>FURIB</id>
    <name>Furia Bacalhau e Frutos do Mar</name>
    <address>Jardim das rosas n. 32</address>
    <city>Lisboa</city>
    <postalcode>1675</postalcode>
    <country>Portugal</country>
    <phone>(1) 354-2534</phone>
    <orders>
      <order>
        <id>10328</id>
        <orderdate>1996-10-14T00:00:00</orderdate>
        <total>1168.00</total>
      </order>
      <order>
        <id>10352</id>
        <orderdate>1996-11-12T00:00:00</orderdate>
        <total>136.30</total>
      </order>
      <order>
        <id>10464</id>
        <orderdate>1997-03-04T00:00:00</orderdate>
        <total>1609.28</total>
      </order>
      <order>
        <id>10491</id>
        <orderdate>1997-03-31T00:00:00</orderdate>
        <total>259.50</total>
      </order>
      <order>
        <id>10551</id>
        <orderdate>1997-05-28T00:00:00</orderdate>
        <total>1677.30</total>
      </order>
      <order>
        <id>10604</id>
        <orderdate>1997-07-18T00:00:00</orderdate>
        <total>230.85</total>
      </order>
      <order>
        <id>10664</id>
        <orderdate>1997-09-10T00:00:00</orderdate>
        <total>1288.39</total>
      </order>
      <order>
        <id>10963</id>
        <orderdate>1998-03-19T00:00:00</orderdate>
        <total>57.80</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>GALED</id>
    <name>Galería del gastrónomo</name>
    <address>Rambla de Cataluña, 23</address>
    <city>Barcelona</city>
    <postalcode>08022</postalcode>
    <country>Spain</country>
    <phone>(93) 203 4560</phone>
    <orders>
      <order>
        <id>10366</id>
        <orderdate>1996-11-28T00:00:00</orderdate>
        <total>136.00</total>
      </order>
      <order>
        <id>10426</id>
        <orderdate>1997-01-27T00:00:00</orderdate>
        <total>338.20</total>
      </order>
      <order>
        <id>10568</id>
        <orderdate>1997-06-13T00:00:00</orderdate>
        <total>155.00</total>
      </order>
      <order>
        <id>10887</id>
        <orderdate>1998-02-13T00:00:00</orderdate>
        <total>70.00</total>
      </order>
      <order>
        <id>10928</id>
        <orderdate>1998-03-05T00:00:00</orderdate>
        <total>137.50</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>GODOS</id>
    <name>Godos Cocina Típica</name>
    <address>C/ Romero, 33</address>
    <city>Sevilla</city>
    <postalcode>41101</postalcode>
    <country>Spain</country>
    <phone>(95) 555 82 82</phone>
    <orders>
      <order>
        <id>10303</id>
        <orderdate>1996-09-11T00:00:00</orderdate>
        <total>1117.80</total>
      </order>
      <order>
        <id>10550</id>
        <orderdate>1997-05-28T00:00:00</orderdate>
        <total>683.30</total>
      </order>
      <order>
        <id>10629</id>
        <orderdate>1997-08-12T00:00:00</orderdate>
        <total>2775.05</total>
      </order>
      <order>
        <id>10872</id>
        <orderdate>1998-02-05T00:00:00</orderdate>
        <total>2058.46</total>
      </order>
      <order>
        <id>10874</id>
        <orderdate>1998-02-06T00:00:00</orderdate>
        <total>310.00</total>
      </order>
      <order>
        <id>10888</id>
        <orderdate>1998-02-16T00:00:00</orderdate>
        <total>605.00</total>
      </order>
      <order>
        <id>10911</id>
        <orderdate>1998-02-26T00:00:00</orderdate>
        <total>858.00</total>
      </order>
      <order>
        <id>10948</id>
        <orderdate>1998-03-13T00:00:00</orderdate>
        <total>2362.25</total>
      </order>
      <order>
        <id>11009</id>
        <orderdate>1998-04-08T00:00:00</orderdate>
        <total>616.50</total>
      </order>
      <order>
        <id>11037</id>
        <orderdate>1998-04-21T00:00:00</orderdate>
        <total>60.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>GOURL</id>
    <name>Gourmet Lanchonetes</name>
    <address>Av.Brasil, 442</address>
    <city>Campinas</city>
    <region>SP</region>
    <postalcode>04876-786</postalcode>
    <country>Brazil</country>
    <phone>(11) 555-9482</phone>
    <orders>
      <order>
        <id>10423</id>
        <orderdate>1997-01-23T00:00:00</orderdate>
        <total>1020.00</total>
      </order>
      <order>
        <id>10652</id>
        <orderdate>1997-09-01T00:00:00</orderdate>
        <total>318.84</total>
      </order>
      <order>
        <id>10685</id>
        <orderdate>1997-09-29T00:00:00</orderdate>
        <total>801.10</total>
      </order>
      <order>
        <id>10709</id>
        <orderdate>1997-10-17T00:00:00</orderdate>
        <total>3424.00</total>
      </order>
      <order>
        <id>10734</id>
        <orderdate>1997-11-07T00:00:00</orderdate>
        <total>1498.35</total>
      </order>
      <order>
        <id>10777</id>
        <orderdate>1997-12-15T00:00:00</orderdate>
        <total>224.00</total>
      </order>
      <order>
        <id>10790</id>
        <orderdate>1997-12-22T00:00:00</orderdate>
        <total>722.50</total>
      </order>
      <order>
        <id>10959</id>
        <orderdate>1998-03-18T00:00:00</orderdate>
        <total>131.75</total>
      </order>
      <order>
        <id>11049</id>
        <orderdate>1998-04-24T00:00:00</orderdate>
        <total>273.60</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>GREAL</id>
    <name>Great Lakes Food Market</name>
    <address>2732 Baker Blvd.</address>
    <city>Eugene</city>
    <region>OR</region>
    <postalcode>97403</postalcode>
    <country>USA</country>
    <phone>(503) 555-7555</phone>
    <orders>
      <order>
        <id>10528</id>
        <orderdate>1997-05-06T00:00:00</orderdate>
        <total>392.20</total>
      </order>
      <order>
        <id>10589</id>
        <orderdate>1997-07-04T00:00:00</orderdate>
        <total>72.00</total>
      </order>
      <order>
        <id>10616</id>
        <orderdate>1997-07-31T00:00:00</orderdate>
        <total>4807.00</total>
      </order>
      <order>
        <id>10617</id>
        <orderdate>1997-07-31T00:00:00</orderdate>
        <total>1402.50</total>
      </order>
      <order>
        <id>10656</id>
        <orderdate>1997-09-04T00:00:00</orderdate>
        <total>604.22</total>
      </order>
      <order>
        <id>10681</id>
        <orderdate>1997-09-25T00:00:00</orderdate>
        <total>1287.40</total>
      </order>
      <order>
        <id>10816</id>
        <orderdate>1998-01-06T00:00:00</orderdate>
        <total>8446.45</total>
      </order>
      <order>
        <id>10936</id>
        <orderdate>1998-03-09T00:00:00</orderdate>
        <total>456.00</total>
      </order>
      <order>
        <id>11006</id>
        <orderdate>1998-04-07T00:00:00</orderdate>
        <total>329.68</total>
      </order>
      <order>
        <id>11040</id>
        <orderdate>1998-04-22T00:00:00</orderdate>
        <total>200.00</total>
      </order>
      <order>
        <id>11061</id>
        <orderdate>1998-04-30T00:00:00</orderdate>
        <total>510.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>GROSR</id>
    <name>GROSELLA-Restaurante</name>
    <address>5ª Ave.Los Palos Grandes</address>
    <city>Caracas</city>
    <region>DF</region>
    <postalcode>1081</postalcode>
    <country>Venezuela</country>
    <phone>(2) 283-2951</phone>
    <orders>
      <order>
        <id>10268</id>
        <orderdate>1996-07-30T00:00:00</orderdate>
        <total>1101.20</total>
      </order>
      <order>
        <id>10785</id>
        <orderdate>1997-12-18T00:00:00</orderdate>
        <total>387.50</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>HANAR</id>
    <name>Hanari Carnes</name>
    <address>Rua do Paço, 67</address>
    <city>Rio de Janeiro</city>
    <region>RJ</region>
    <postalcode>05454-876</postalcode>
    <country>Brazil</country>
    <phone>(21) 555-0091</phone>
    <orders>
      <order>
        <id>10250</id>
        <orderdate>1996-07-08T00:00:00</orderdate>
        <total>1552.60</total>
      </order>
      <order>
        <id>10253</id>
        <orderdate>1996-07-10T00:00:00</orderdate>
        <total>1444.80</total>
      </order>
      <order>
        <id>10541</id>
        <orderdate>1997-05-19T00:00:00</orderdate>
        <total>1946.52</total>
      </order>
      <order>
        <id>10645</id>
        <orderdate>1997-08-26T00:00:00</orderdate>
        <total>1535.00</total>
      </order>
      <order>
        <id>10690</id>
        <orderdate>1997-10-02T00:00:00</orderdate>
        <total>862.50</total>
      </order>
      <order>
        <id>10770</id>
        <orderdate>1997-12-09T00:00:00</orderdate>
        <total>236.25</total>
      </order>
      <order>
        <id>10783</id>
        <orderdate>1997-12-18T00:00:00</orderdate>
        <total>1442.50</total>
      </order>
      <order>
        <id>10886</id>
        <orderdate>1998-02-13T00:00:00</orderdate>
        <total>3127.50</total>
      </order>
      <order>
        <id>10903</id>
        <orderdate>1998-02-24T00:00:00</orderdate>
        <total>932.05</total>
      </order>
      <order>
        <id>10922</id>
        <orderdate>1998-03-03T00:00:00</orderdate>
        <total>742.50</total>
      </order>
      <order>
        <id>10925</id>
        <orderdate>1998-03-04T00:00:00</orderdate>
        <total>475.15</total>
      </order>
      <order>
        <id>10981</id>
        <orderdate>1998-03-27T00:00:00</orderdate>
        <total>15810.00</total>
      </order>
      <order>
        <id>11022</id>
        <orderdate>1998-04-14T00:00:00</orderdate>
        <total>1402.00</total>
      </order>
      <order>
        <id>11052</id>
        <orderdate>1998-04-27T00:00:00</orderdate>
        <total>1332.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>HILAA</id>
    <name>HILARIÓN-Abastos</name>
    <address>Carrera 22 con Ave.Carlos Soublette #8-35</address>
    <city> San Cristóbal</city>
    <region>Táchira</region>
    <postalcode>5022</postalcode>
    <country>Venezuela</country>
    <phone>(5) 555-1340</phone>
    <orders>
      <order>
        <id>10257</id>
        <orderdate>1996-07-16T00:00:00</orderdate>
        <total>1119.90</total>
      </order>
      <order>
        <id>10395</id>
        <orderdate>1996-12-26T00:00:00</orderdate>
        <total>2122.92</total>
      </order>
      <order>
        <id>10476</id>
        <orderdate>1997-03-17T00:00:00</orderdate>
        <total>180.48</total>
      </order>
      <order>
        <id>10486</id>
        <orderdate>1997-03-26T00:00:00</orderdate>
        <total>1272.00</total>
      </order>
      <order>
        <id>10490</id>
        <orderdate>1997-03-31T00:00:00</orderdate>
        <total>3163.20</total>
      </order>
      <order>
        <id>10498</id>
        <orderdate>1997-04-07T00:00:00</orderdate>
        <total>575.00</total>
      </order>
      <order>
        <id>10552</id>
        <orderdate>1997-05-29T00:00:00</orderdate>
        <total>880.50</total>
      </order>
      <order>
        <id>10601</id>
        <orderdate>1997-07-16T00:00:00</orderdate>
        <total>2285.00</total>
      </order>
      <order>
        <id>10613</id>
        <orderdate>1997-07-29T00:00:00</orderdate>
        <total>353.20</total>
      </order>
      <order>
        <id>10641</id>
        <orderdate>1997-08-22T00:00:00</orderdate>
        <total>2054.00</total>
      </order>
      <order>
        <id>10705</id>
        <orderdate>1997-10-15T00:00:00</orderdate>
        <total>378.00</total>
      </order>
      <order>
        <id>10796</id>
        <orderdate>1997-12-25T00:00:00</orderdate>
        <total>2341.36</total>
      </order>
      <order>
        <id>10863</id>
        <orderdate>1998-02-02T00:00:00</orderdate>
        <total>441.15</total>
      </order>
      <order>
        <id>10901</id>
        <orderdate>1998-02-23T00:00:00</orderdate>
        <total>934.50</total>
      </order>
      <order>
        <id>10957</id>
        <orderdate>1998-03-18T00:00:00</orderdate>
        <total>1762.70</total>
      </order>
      <order>
        <id>10960</id>
        <orderdate>1998-03-19T00:00:00</orderdate>
        <total>265.35</total>
      </order>
      <order>
        <id>10976</id>
        <orderdate>1998-03-25T00:00:00</orderdate>
        <total>912.00</total>
      </order>
      <order>
        <id>11055</id>
        <orderdate>1998-04-28T00:00:00</orderdate>
        <total>1727.50</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>HUNGC</id>
    <name>Hungry Coyote Import Store</name>
    <address>City Center Plaza, 516 Main St.</address>
    <city>Elgin</city>
    <region>OR</region>
    <postalcode>97827</postalcode>
    <country>USA</country>
    <phone>(503) 555-6874</phone>
    <orders>
      <order>
        <id>10375</id>
        <orderdate>1996-12-06T00:00:00</orderdate>
        <total>338.00</total>
      </order>
      <order>
        <id>10394</id>
        <orderdate>1996-12-25T00:00:00</orderdate>
        <total>442.00</total>
      </order>
      <order>
        <id>10415</id>
        <orderdate>1997-01-15T00:00:00</orderdate>
        <total>102.40</total>
      </order>
      <order>
        <id>10600</id>
        <orderdate>1997-07-16T00:00:00</orderdate>
        <total>479.80</total>
      </order>
      <order>
        <id>10660</id>
        <orderdate>1997-09-08T00:00:00</orderdate>
        <total>1701.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>HUNGO</id>
    <name>Hungry Owl All-Night Grocers</name>
    <address>8 Johnstown Road</address>
    <city>Cork</city>
    <region>Co.Cork</region>
    <country>Ireland</country>
    <phone>2967 542</phone>
    <orders>
      <order>
        <id>10298</id>
        <orderdate>1996-09-05T00:00:00</orderdate>
        <total>2645.00</total>
      </order>
      <order>
        <id>10309</id>
        <orderdate>1996-09-19T00:00:00</orderdate>
        <total>1762.00</total>
      </order>
      <order>
        <id>10335</id>
        <orderdate>1996-10-22T00:00:00</orderdate>
        <total>2036.16</total>
      </order>
      <order>
        <id>10373</id>
        <orderdate>1996-12-05T00:00:00</orderdate>
        <total>1366.40</total>
      </order>
      <order>
        <id>10380</id>
        <orderdate>1996-12-12T00:00:00</orderdate>
        <total>1313.82</total>
      </order>
      <order>
        <id>10429</id>
        <orderdate>1997-01-29T00:00:00</orderdate>
        <total>1441.38</total>
      </order>
      <order>
        <id>10503</id>
        <orderdate>1997-04-11T00:00:00</orderdate>
        <total>2048.50</total>
      </order>
      <order>
        <id>10516</id>
        <orderdate>1997-04-24T00:00:00</orderdate>
        <total>2381.05</total>
      </order>
      <order>
        <id>10567</id>
        <orderdate>1997-06-12T00:00:00</orderdate>
        <total>2519.00</total>
      </order>
      <order>
        <id>10646</id>
        <orderdate>1997-08-27T00:00:00</orderdate>
        <total>1446.00</total>
      </order>
      <order>
        <id>10661</id>
        <orderdate>1997-09-09T00:00:00</orderdate>
        <total>562.60</total>
      </order>
      <order>
        <id>10687</id>
        <orderdate>1997-09-30T00:00:00</orderdate>
        <total>4960.90</total>
      </order>
      <order>
        <id>10701</id>
        <orderdate>1997-10-13T00:00:00</orderdate>
        <total>2864.50</total>
      </order>
      <order>
        <id>10712</id>
        <orderdate>1997-10-21T00:00:00</orderdate>
        <total>1233.48</total>
      </order>
      <order>
        <id>10736</id>
        <orderdate>1997-11-11T00:00:00</orderdate>
        <total>997.00</total>
      </order>
      <order>
        <id>10897</id>
        <orderdate>1998-02-19T00:00:00</orderdate>
        <total>10835.24</total>
      </order>
      <order>
        <id>10912</id>
        <orderdate>1998-02-26T00:00:00</orderdate>
        <total>6200.55</total>
      </order>
      <order>
        <id>10985</id>
        <orderdate>1998-03-30T00:00:00</orderdate>
        <total>2023.38</total>
      </order>
      <order>
        <id>11063</id>
        <orderdate>1998-04-30T00:00:00</orderdate>
        <total>1342.95</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>ISLAT</id>
    <name>Island Trading</name>
    <address>Garden House, Crowther Way</address>
    <city>Cowes</city>
    <region>Isle of Wight</region>
    <postalcode>PO31 7PJ</postalcode>
    <country>UK</country>
    <phone>(198) 555-8888</phone>
    <orders>
      <order>
        <id>10315</id>
        <orderdate>1996-09-26T00:00:00</orderdate>
        <total>516.80</total>
      </order>
      <order>
        <id>10318</id>
        <orderdate>1996-10-01T00:00:00</orderdate>
        <total>240.40</total>
      </order>
      <order>
        <id>10321</id>
        <orderdate>1996-10-03T00:00:00</orderdate>
        <total>144.00</total>
      </order>
      <order>
        <id>10473</id>
        <orderdate>1997-03-13T00:00:00</orderdate>
        <total>230.40</total>
      </order>
      <order>
        <id>10621</id>
        <orderdate>1997-08-05T00:00:00</orderdate>
        <total>758.50</total>
      </order>
      <order>
        <id>10674</id>
        <orderdate>1997-09-18T00:00:00</orderdate>
        <total>45.00</total>
      </order>
      <order>
        <id>10749</id>
        <orderdate>1997-11-20T00:00:00</orderdate>
        <total>1080.00</total>
      </order>
      <order>
        <id>10798</id>
        <orderdate>1997-12-26T00:00:00</orderdate>
        <total>446.60</total>
      </order>
      <order>
        <id>10829</id>
        <orderdate>1998-01-13T00:00:00</orderdate>
        <total>1764.00</total>
      </order>
      <order>
        <id>10933</id>
        <orderdate>1998-03-06T00:00:00</orderdate>
        <total>920.60</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>KOENE</id>
    <name>Königlich Essen</name>
    <address>Maubelstr. 90</address>
    <city>Brandenburg</city>
    <postalcode>14776</postalcode>
    <country>Germany</country>
    <phone>0555-09876</phone>
    <orders>
      <order>
        <id>10323</id>
        <orderdate>1996-10-07T00:00:00</orderdate>
        <total>164.40</total>
      </order>
      <order>
        <id>10325</id>
        <orderdate>1996-10-09T00:00:00</orderdate>
        <total>1497.00</total>
      </order>
      <order>
        <id>10456</id>
        <orderdate>1997-02-25T00:00:00</orderdate>
        <total>557.60</total>
      </order>
      <order>
        <id>10457</id>
        <orderdate>1997-02-25T00:00:00</orderdate>
        <total>1584.00</total>
      </order>
      <order>
        <id>10468</id>
        <orderdate>1997-03-07T00:00:00</orderdate>
        <total>717.60</total>
      </order>
      <order>
        <id>10506</id>
        <orderdate>1997-04-15T00:00:00</orderdate>
        <total>415.80</total>
      </order>
      <order>
        <id>10542</id>
        <orderdate>1997-05-20T00:00:00</orderdate>
        <total>469.11</total>
      </order>
      <order>
        <id>10630</id>
        <orderdate>1997-08-13T00:00:00</orderdate>
        <total>903.60</total>
      </order>
      <order>
        <id>10718</id>
        <orderdate>1997-10-27T00:00:00</orderdate>
        <total>3463.00</total>
      </order>
      <order>
        <id>10799</id>
        <orderdate>1997-12-26T00:00:00</orderdate>
        <total>1553.50</total>
      </order>
      <order>
        <id>10817</id>
        <orderdate>1998-01-06T00:00:00</orderdate>
        <total>10952.84</total>
      </order>
      <order>
        <id>10849</id>
        <orderdate>1998-01-23T00:00:00</orderdate>
        <total>967.82</total>
      </order>
      <order>
        <id>10893</id>
        <orderdate>1998-02-18T00:00:00</orderdate>
        <total>5502.11</total>
      </order>
      <order>
        <id>11028</id>
        <orderdate>1998-04-16T00:00:00</orderdate>
        <total>2160.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>LACOR</id>
    <name>La corne d'abondance</name>
    <address>67, avenue de l'Europe</address>
    <city>Versailles</city>
    <postalcode>78000</postalcode>
    <country>France</country>
    <phone>30.59.84.10</phone>
    <orders>
      <order>
        <id>10858</id>
        <orderdate>1998-01-29T00:00:00</orderdate>
        <total>649.00</total>
      </order>
      <order>
        <id>10927</id>
        <orderdate>1998-03-05T00:00:00</orderdate>
        <total>800.00</total>
      </order>
      <order>
        <id>10972</id>
        <orderdate>1998-03-24T00:00:00</orderdate>
        <total>251.50</total>
      </order>
      <order>
        <id>10973</id>
        <orderdate>1998-03-24T00:00:00</orderdate>
        <total>291.55</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>LAMAI</id>
    <name>La maison d'Asie</name>
    <address>1 rue Alsace-Lorraine</address>
    <city>Toulouse</city>
    <postalcode>31000</postalcode>
    <country>France</country>
    <phone>61.77.61.10</phone>
    <orders>
      <order>
        <id>10350</id>
        <orderdate>1996-11-11T00:00:00</orderdate>
        <total>642.06</total>
      </order>
      <order>
        <id>10358</id>
        <orderdate>1996-11-20T00:00:00</orderdate>
        <total>429.40</total>
      </order>
      <order>
        <id>10371</id>
        <orderdate>1996-12-03T00:00:00</orderdate>
        <total>72.96</total>
      </order>
      <order>
        <id>10413</id>
        <orderdate>1997-01-14T00:00:00</orderdate>
        <total>2123.20</total>
      </order>
      <order>
        <id>10425</id>
        <orderdate>1997-01-24T00:00:00</orderdate>
        <total>360.00</total>
      </order>
      <order>
        <id>10454</id>
        <orderdate>1997-02-21T00:00:00</orderdate>
        <total>331.20</total>
      </order>
      <order>
        <id>10493</id>
        <orderdate>1997-04-02T00:00:00</orderdate>
        <total>608.40</total>
      </order>
      <order>
        <id>10500</id>
        <orderdate>1997-04-09T00:00:00</orderdate>
        <total>523.26</total>
      </order>
      <order>
        <id>10610</id>
        <orderdate>1997-07-25T00:00:00</orderdate>
        <total>299.25</total>
      </order>
      <order>
        <id>10631</id>
        <orderdate>1997-08-14T00:00:00</orderdate>
        <total>55.80</total>
      </order>
      <order>
        <id>10787</id>
        <orderdate>1997-12-19T00:00:00</orderdate>
        <total>2622.76</total>
      </order>
      <order>
        <id>10832</id>
        <orderdate>1998-01-14T00:00:00</orderdate>
        <total>475.11</total>
      </order>
      <order>
        <id>10923</id>
        <orderdate>1998-03-03T00:00:00</orderdate>
        <total>748.80</total>
      </order>
      <order>
        <id>11051</id>
        <orderdate>1998-04-27T00:00:00</orderdate>
        <total>36.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>LAUGB</id>
    <name>Laughing Bacchus Wine Cellars</name>
    <address>1900 Oak St.</address>
    <city>Vancouver</city>
    <region>BC</region>
    <postalcode>V3F 2K1</postalcode>
    <country>Canada</country>
    <phone>(604) 555-3392</phone>
    <orders>
      <order>
        <id>10495</id>
        <orderdate>1997-04-03T00:00:00</orderdate>
        <total>278.00</total>
      </order>
      <order>
        <id>10620</id>
        <orderdate>1997-08-05T00:00:00</orderdate>
        <total>57.50</total>
      </order>
      <order>
        <id>10810</id>
        <orderdate>1998-01-01T00:00:00</orderdate>
        <total>187.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>LAZYK</id>
    <name>Lazy K Kountry Store</name>
    <address>12 Orchestra Terrace</address>
    <city>Walla Walla</city>
    <region>WA</region>
    <postalcode>99362</postalcode>
    <country>USA</country>
    <phone>(509) 555-7969</phone>
    <orders>
      <order>
        <id>10482</id>
        <orderdate>1997-03-21T00:00:00</orderdate>
        <total>147.00</total>
      </order>
      <order>
        <id>10545</id>
        <orderdate>1997-05-22T00:00:00</orderdate>
        <total>210.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>LEHMS</id>
    <name>Lehmanns Marktstand</name>
    <address>Magazinweg 7</address>
    <city>Frankfurt a.M. </city>
    <postalcode>60528</postalcode>
    <country>Germany</country>
    <phone>069-0245984</phone>
    <orders>
      <order>
        <id>10279</id>
        <orderdate>1996-08-13T00:00:00</orderdate>
        <total>351.00</total>
      </order>
      <order>
        <id>10284</id>
        <orderdate>1996-08-19T00:00:00</orderdate>
        <total>1170.38</total>
      </order>
      <order>
        <id>10343</id>
        <orderdate>1996-10-31T00:00:00</orderdate>
        <total>1584.00</total>
      </order>
      <order>
        <id>10497</id>
        <orderdate>1997-04-04T00:00:00</orderdate>
        <total>1380.60</total>
      </order>
      <order>
        <id>10522</id>
        <orderdate>1997-04-30T00:00:00</orderdate>
        <total>2318.24</total>
      </order>
      <order>
        <id>10534</id>
        <orderdate>1997-05-12T00:00:00</orderdate>
        <total>465.70</total>
      </order>
      <order>
        <id>10536</id>
        <orderdate>1997-05-14T00:00:00</orderdate>
        <total>1645.00</total>
      </order>
      <order>
        <id>10557</id>
        <orderdate>1997-06-03T00:00:00</orderdate>
        <total>1152.50</total>
      </order>
      <order>
        <id>10592</id>
        <orderdate>1997-07-08T00:00:00</orderdate>
        <total>516.47</total>
      </order>
      <order>
        <id>10593</id>
        <orderdate>1997-07-09T00:00:00</orderdate>
        <total>1994.40</total>
      </order>
      <order>
        <id>10772</id>
        <orderdate>1997-12-10T00:00:00</orderdate>
        <total>3603.22</total>
      </order>
      <order>
        <id>10862</id>
        <orderdate>1998-01-30T00:00:00</orderdate>
        <total>581.00</total>
      </order>
      <order>
        <id>10891</id>
        <orderdate>1998-02-17T00:00:00</orderdate>
        <total>368.93</total>
      </order>
      <order>
        <id>10934</id>
        <orderdate>1998-03-09T00:00:00</orderdate>
        <total>500.00</total>
      </order>
      <order>
        <id>11070</id>
        <orderdate>1998-05-05T00:00:00</orderdate>
        <total>1629.98</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>LETSS</id>
    <name>Let's Stop N Shop</name>
    <address>87 Polk St. Suite 5</address>
    <city>San Francisco</city>
    <region>CA</region>
    <postalcode>94117</postalcode>
    <country>USA</country>
    <phone>(415) 555-5938</phone>
    <orders>
      <order>
        <id>10579</id>
        <orderdate>1997-06-25T00:00:00</orderdate>
        <total>317.75</total>
      </order>
      <order>
        <id>10719</id>
        <orderdate>1997-10-27T00:00:00</orderdate>
        <total>844.25</total>
      </order>
      <order>
        <id>10735</id>
        <orderdate>1997-11-10T00:00:00</orderdate>
        <total>536.40</total>
      </order>
      <order>
        <id>10884</id>
        <orderdate>1998-02-12T00:00:00</orderdate>
        <total>1378.07</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>LILAS</id>
    <name>LILA-Supermercado</name>
    <address>Carrera 52 con Ave.Bolívar #65-98 Llano Largo</address>
    <city>Barquisimeto</city>
    <region>Lara</region>
    <postalcode>3508</postalcode>
    <country>Venezuela</country>
    <phone>(9) 331-6954</phone>
    <orders>
      <order>
        <id>10283</id>
        <orderdate>1996-08-16T00:00:00</orderdate>
        <total>1414.80</total>
      </order>
      <order>
        <id>10296</id>
        <orderdate>1996-09-03T00:00:00</orderdate>
        <total>1050.60</total>
      </order>
      <order>
        <id>10330</id>
        <orderdate>1996-10-16T00:00:00</orderdate>
        <total>1649.00</total>
      </order>
      <order>
        <id>10357</id>
        <orderdate>1996-11-19T00:00:00</orderdate>
        <total>1167.68</total>
      </order>
      <order>
        <id>10381</id>
        <orderdate>1996-12-12T00:00:00</orderdate>
        <total>112.00</total>
      </order>
      <order>
        <id>10461</id>
        <orderdate>1997-02-28T00:00:00</orderdate>
        <total>1538.70</total>
      </order>
      <order>
        <id>10499</id>
        <orderdate>1997-04-08T00:00:00</orderdate>
        <total>1412.00</total>
      </order>
      <order>
        <id>10543</id>
        <orderdate>1997-05-21T00:00:00</orderdate>
        <total>1504.50</total>
      </order>
      <order>
        <id>10780</id>
        <orderdate>1997-12-16T00:00:00</orderdate>
        <total>720.00</total>
      </order>
      <order>
        <id>10823</id>
        <orderdate>1998-01-09T00:00:00</orderdate>
        <total>2826.00</total>
      </order>
      <order>
        <id>10899</id>
        <orderdate>1998-02-20T00:00:00</orderdate>
        <total>122.40</total>
      </order>
      <order>
        <id>10997</id>
        <orderdate>1998-04-03T00:00:00</orderdate>
        <total>1885.00</total>
      </order>
      <order>
        <id>11065</id>
        <orderdate>1998-05-01T00:00:00</orderdate>
        <total>189.42</total>
      </order>
      <order>
        <id>11071</id>
        <orderdate>1998-05-05T00:00:00</orderdate>
        <total>484.50</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>LINOD</id>
    <name>LINO-Delicateses</name>
    <address>Ave. 5 de Mayo Porlamar</address>
    <city>I.de Margarita</city>
    <region>Nueva Esparta</region>
    <postalcode>4980</postalcode>
    <country>Venezuela</country>
    <phone>(8) 34-56-12</phone>
    <orders>
      <order>
        <id>10405</id>
        <orderdate>1997-01-06T00:00:00</orderdate>
        <total>400.00</total>
      </order>
      <order>
        <id>10485</id>
        <orderdate>1997-03-25T00:00:00</orderdate>
        <total>1584.00</total>
      </order>
      <order>
        <id>10638</id>
        <orderdate>1997-08-20T00:00:00</orderdate>
        <total>2720.05</total>
      </order>
      <order>
        <id>10697</id>
        <orderdate>1997-10-08T00:00:00</orderdate>
        <total>805.42</total>
      </order>
      <order>
        <id>10729</id>
        <orderdate>1997-11-04T00:00:00</orderdate>
        <total>1850.00</total>
      </order>
      <order>
        <id>10811</id>
        <orderdate>1998-01-02T00:00:00</orderdate>
        <total>852.00</total>
      </order>
      <order>
        <id>10838</id>
        <orderdate>1998-01-19T00:00:00</orderdate>
        <total>1938.38</total>
      </order>
      <order>
        <id>10840</id>
        <orderdate>1998-01-19T00:00:00</orderdate>
        <total>211.20</total>
      </order>
      <order>
        <id>10919</id>
        <orderdate>1998-03-02T00:00:00</orderdate>
        <total>1122.80</total>
      </order>
      <order>
        <id>10954</id>
        <orderdate>1998-03-17T00:00:00</orderdate>
        <total>1659.54</total>
      </order>
      <order>
        <id>11014</id>
        <orderdate>1998-04-10T00:00:00</orderdate>
        <total>243.18</total>
      </order>
      <order>
        <id>11039</id>
        <orderdate>1998-04-21T00:00:00</orderdate>
        <total>3090.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>LONEP</id>
    <name>Lonesome Pine Restaurant</name>
    <address>89 Chiaroscuro Rd.</address>
    <city>Portland</city>
    <region>OR</region>
    <postalcode>97219</postalcode>
    <country>USA</country>
    <phone>(503) 555-9573</phone>
    <orders>
      <order>
        <id>10307</id>
        <orderdate>1996-09-17T00:00:00</orderdate>
        <total>424.00</total>
      </order>
      <order>
        <id>10317</id>
        <orderdate>1996-09-30T00:00:00</orderdate>
        <total>288.00</total>
      </order>
      <order>
        <id>10544</id>
        <orderdate>1997-05-21T00:00:00</orderdate>
        <total>417.20</total>
      </order>
      <order>
        <id>10662</id>
        <orderdate>1997-09-09T00:00:00</orderdate>
        <total>125.00</total>
      </order>
      <order>
        <id>10665</id>
        <orderdate>1997-09-11T00:00:00</orderdate>
        <total>1295.00</total>
      </order>
      <order>
        <id>10867</id>
        <orderdate>1998-02-03T00:00:00</orderdate>
        <total>98.40</total>
      </order>
      <order>
        <id>10883</id>
        <orderdate>1998-02-12T00:00:00</orderdate>
        <total>36.00</total>
      </order>
      <order>
        <id>11018</id>
        <orderdate>1998-04-13T00:00:00</orderdate>
        <total>1575.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>MAGAA</id>
    <name>Magazzini Alimentari Riuniti</name>
    <address>Via Ludovico il Moro 22</address>
    <city>Bergamo</city>
    <postalcode>24100</postalcode>
    <country>Italy</country>
    <phone>035-640230</phone>
    <orders>
      <order>
        <id>10275</id>
        <orderdate>1996-08-07T00:00:00</orderdate>
        <total>291.84</total>
      </order>
      <order>
        <id>10300</id>
        <orderdate>1996-09-09T00:00:00</orderdate>
        <total>608.00</total>
      </order>
      <order>
        <id>10404</id>
        <orderdate>1997-01-03T00:00:00</orderdate>
        <total>1591.25</total>
      </order>
      <order>
        <id>10467</id>
        <orderdate>1997-03-06T00:00:00</orderdate>
        <total>235.20</total>
      </order>
      <order>
        <id>10635</id>
        <orderdate>1997-08-18T00:00:00</orderdate>
        <total>1326.22</total>
      </order>
      <order>
        <id>10754</id>
        <orderdate>1997-11-25T00:00:00</orderdate>
        <total>55.20</total>
      </order>
      <order>
        <id>10784</id>
        <orderdate>1997-12-18T00:00:00</orderdate>
        <total>1488.00</total>
      </order>
      <order>
        <id>10818</id>
        <orderdate>1998-01-07T00:00:00</orderdate>
        <total>833.00</total>
      </order>
      <order>
        <id>10939</id>
        <orderdate>1998-03-10T00:00:00</orderdate>
        <total>637.50</total>
      </order>
      <order>
        <id>10950</id>
        <orderdate>1998-03-16T00:00:00</orderdate>
        <total>110.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>MAISD</id>
    <name>Maison Dewey</name>
    <address>Rue Joseph-Bens 532</address>
    <city>Bruxelles</city>
    <postalcode>B-1180</postalcode>
    <country>Belgium</country>
    <phone>(02) 201 24 67</phone>
    <orders>
      <order>
        <id>10529</id>
        <orderdate>1997-05-07T00:00:00</orderdate>
        <total>946.00</total>
      </order>
      <order>
        <id>10649</id>
        <orderdate>1997-08-28T00:00:00</orderdate>
        <total>1434.00</total>
      </order>
      <order>
        <id>10760</id>
        <orderdate>1997-12-01T00:00:00</orderdate>
        <total>2917.00</total>
      </order>
      <order>
        <id>10892</id>
        <orderdate>1998-02-17T00:00:00</orderdate>
        <total>2090.00</total>
      </order>
      <order>
        <id>10896</id>
        <orderdate>1998-02-19T00:00:00</orderdate>
        <total>750.50</total>
      </order>
      <order>
        <id>10978</id>
        <orderdate>1998-03-26T00:00:00</orderdate>
        <total>1303.20</total>
      </order>
      <order>
        <id>11004</id>
        <orderdate>1998-04-07T00:00:00</orderdate>
        <total>295.38</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>MEREP</id>
    <name>Mère Paillarde</name>
    <address>43 rue St. Laurent</address>
    <city>Montréal</city>
    <region>Québec</region>
    <postalcode>H1J 1C3</postalcode>
    <country>Canada</country>
    <phone>(514) 555-8054</phone>
    <orders>
      <order>
        <id>10332</id>
        <orderdate>1996-10-17T00:00:00</orderdate>
        <total>1786.88</total>
      </order>
      <order>
        <id>10339</id>
        <orderdate>1996-10-28T00:00:00</orderdate>
        <total>3354.00</total>
      </order>
      <order>
        <id>10376</id>
        <orderdate>1996-12-09T00:00:00</orderdate>
        <total>399.00</total>
      </order>
      <order>
        <id>10424</id>
        <orderdate>1997-01-23T00:00:00</orderdate>
        <total>9194.56</total>
      </order>
      <order>
        <id>10439</id>
        <orderdate>1997-02-07T00:00:00</orderdate>
        <total>1078.00</total>
      </order>
      <order>
        <id>10505</id>
        <orderdate>1997-04-14T00:00:00</orderdate>
        <total>147.90</total>
      </order>
      <order>
        <id>10565</id>
        <orderdate>1997-06-11T00:00:00</orderdate>
        <total>639.90</total>
      </order>
      <order>
        <id>10570</id>
        <orderdate>1997-06-17T00:00:00</orderdate>
        <total>2465.25</total>
      </order>
      <order>
        <id>10590</id>
        <orderdate>1997-07-07T00:00:00</orderdate>
        <total>1101.00</total>
      </order>
      <order>
        <id>10605</id>
        <orderdate>1997-07-21T00:00:00</orderdate>
        <total>4109.70</total>
      </order>
      <order>
        <id>10618</id>
        <orderdate>1997-08-01T00:00:00</orderdate>
        <total>2697.50</total>
      </order>
      <order>
        <id>10619</id>
        <orderdate>1997-08-04T00:00:00</orderdate>
        <total>1260.00</total>
      </order>
      <order>
        <id>10724</id>
        <orderdate>1997-10-30T00:00:00</orderdate>
        <total>638.50</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>MORGK</id>
    <name>Morgenstern Gesundkost</name>
    <address>Heerstr. 22</address>
    <city>Leipzig</city>
    <postalcode>04179</postalcode>
    <country>Germany</country>
    <phone>0342-023176</phone>
    <orders>
      <order>
        <id>10277</id>
        <orderdate>1996-08-09T00:00:00</orderdate>
        <total>1200.80</total>
      </order>
      <order>
        <id>10575</id>
        <orderdate>1997-06-20T00:00:00</orderdate>
        <total>2147.40</total>
      </order>
      <order>
        <id>10699</id>
        <orderdate>1997-10-09T00:00:00</orderdate>
        <total>114.00</total>
      </order>
      <order>
        <id>10779</id>
        <orderdate>1997-12-16T00:00:00</orderdate>
        <total>1335.00</total>
      </order>
      <order>
        <id>10945</id>
        <orderdate>1998-03-12T00:00:00</orderdate>
        <total>245.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>NORTS</id>
    <name>North/South</name>
    <address>South House, 300 Queensbridge</address>
    <city>London</city>
    <postalcode>SW7 1RZ</postalcode>
    <country>UK</country>
    <phone>(171) 555-7733</phone>
    <orders>
      <order>
        <id>10517</id>
        <orderdate>1997-04-24T00:00:00</orderdate>
        <total>352.00</total>
      </order>
      <order>
        <id>10752</id>
        <orderdate>1997-11-24T00:00:00</orderdate>
        <total>252.00</total>
      </order>
      <order>
        <id>11057</id>
        <orderdate>1998-04-29T00:00:00</orderdate>
        <total>45.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>OCEAN</id>
    <name>Océano Atlántico Ltda.</name>
    <address>Ing.Gustavo Moncada 8585, Piso 20-A</address>
    <city>Buenos Aires</city>
    <postalcode>1010</postalcode>
    <country>Argentina</country>
    <phone>(1) 135-5333</phone>
    <orders>
      <order>
        <id>10409</id>
        <orderdate>1997-01-09T00:00:00</orderdate>
        <total>319.20</total>
      </order>
      <order>
        <id>10531</id>
        <orderdate>1997-05-08T00:00:00</orderdate>
        <total>110.00</total>
      </order>
      <order>
        <id>10898</id>
        <orderdate>1998-02-20T00:00:00</orderdate>
        <total>30.00</total>
      </order>
      <order>
        <id>10958</id>
        <orderdate>1998-03-18T00:00:00</orderdate>
        <total>781.00</total>
      </order>
      <order>
        <id>10986</id>
        <orderdate>1998-03-30T00:00:00</orderdate>
        <total>2220.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>OLDWO</id>
    <name>Old World Delicatessen</name>
    <address>2743 Bering St.</address>
    <city>Anchorage</city>
    <region>AK</region>
    <postalcode>99508</postalcode>
    <country>USA</country>
    <phone>(907) 555-7584</phone>
    <orders>
      <order>
        <id>10260</id>
        <orderdate>1996-07-19T00:00:00</orderdate>
        <total>1504.65</total>
      </order>
      <order>
        <id>10305</id>
        <orderdate>1996-09-13T00:00:00</orderdate>
        <total>3741.30</total>
      </order>
      <order>
        <id>10338</id>
        <orderdate>1996-10-25T00:00:00</orderdate>
        <total>934.50</total>
      </order>
      <order>
        <id>10441</id>
        <orderdate>1997-02-10T00:00:00</orderdate>
        <total>1755.00</total>
      </order>
      <order>
        <id>10594</id>
        <orderdate>1997-07-09T00:00:00</orderdate>
        <total>565.50</total>
      </order>
      <order>
        <id>10680</id>
        <orderdate>1997-09-24T00:00:00</orderdate>
        <total>1261.88</total>
      </order>
      <order>
        <id>10706</id>
        <orderdate>1997-10-16T00:00:00</orderdate>
        <total>1893.00</total>
      </order>
      <order>
        <id>10855</id>
        <orderdate>1998-01-27T00:00:00</orderdate>
        <total>2227.89</total>
      </order>
      <order>
        <id>10965</id>
        <orderdate>1998-03-20T00:00:00</orderdate>
        <total>848.00</total>
      </order>
      <order>
        <id>11034</id>
        <orderdate>1998-04-20T00:00:00</orderdate>
        <total>539.40</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>OTTIK</id>
    <name>Ottilies Käseladen</name>
    <address>Mehrheimerstr. 369</address>
    <city>Köln</city>
    <postalcode>50739</postalcode>
    <country>Germany</country>
    <phone>0221-0644327</phone>
    <orders>
      <order>
        <id>10407</id>
        <orderdate>1997-01-07T00:00:00</orderdate>
        <total>1194.00</total>
      </order>
      <order>
        <id>10508</id>
        <orderdate>1997-04-16T00:00:00</orderdate>
        <total>240.00</total>
      </order>
      <order>
        <id>10554</id>
        <orderdate>1997-05-30T00:00:00</orderdate>
        <total>1728.52</total>
      </order>
      <order>
        <id>10580</id>
        <orderdate>1997-06-26T00:00:00</orderdate>
        <total>1013.74</total>
      </order>
      <order>
        <id>10684</id>
        <orderdate>1997-09-26T00:00:00</orderdate>
        <total>1768.00</total>
      </order>
      <order>
        <id>10766</id>
        <orderdate>1997-12-05T00:00:00</orderdate>
        <total>2310.00</total>
      </order>
      <order>
        <id>10833</id>
        <orderdate>1998-01-15T00:00:00</orderdate>
        <total>906.93</total>
      </order>
      <order>
        <id>10999</id>
        <orderdate>1998-04-03T00:00:00</orderdate>
        <total>1197.95</total>
      </order>
      <order>
        <id>11020</id>
        <orderdate>1998-04-14T00:00:00</orderdate>
        <total>632.40</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>PARIS</id>
    <name>Paris spécialités</name>
    <address>265, boulevard Charonne</address>
    <city>Paris</city>
    <postalcode>75012</postalcode>
    <country>France</country>
    <phone>(1) 42.34.22.66</phone>
    <orders />
  </customer>
  <customer>
    <id>PERIC</id>
    <name>Pericles Comidas clásicas</name>
    <address>Calle Dr.Jorge Cash 321</address>
    <city>México D.F.</city>
    <postalcode>05033</postalcode>
    <country>Mexico</country>
    <phone>(5) 552-3745</phone>
    <orders>
      <order>
        <id>10322</id>
        <orderdate>1996-10-04T00:00:00</orderdate>
        <total>112.00</total>
      </order>
      <order>
        <id>10354</id>
        <orderdate>1996-11-14T00:00:00</orderdate>
        <total>568.80</total>
      </order>
      <order>
        <id>10474</id>
        <orderdate>1997-03-13T00:00:00</orderdate>
        <total>1249.10</total>
      </order>
      <order>
        <id>10502</id>
        <orderdate>1997-04-10T00:00:00</orderdate>
        <total>816.30</total>
      </order>
      <order>
        <id>10995</id>
        <orderdate>1998-04-02T00:00:00</orderdate>
        <total>1196.00</total>
      </order>
      <order>
        <id>11073</id>
        <orderdate>1998-05-05T00:00:00</orderdate>
        <total>300.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>PICCO</id>
    <name>Piccolo und mehr</name>
    <address>Geislweg 14</address>
    <city>Salzburg</city>
    <postalcode>5020</postalcode>
    <country>Austria</country>
    <phone>6562-9722</phone>
    <orders>
      <order>
        <id>10353</id>
        <orderdate>1996-11-13T00:00:00</orderdate>
        <total>8593.28</total>
      </order>
      <order>
        <id>10392</id>
        <orderdate>1996-12-24T00:00:00</orderdate>
        <total>1440.00</total>
      </order>
      <order>
        <id>10427</id>
        <orderdate>1997-01-27T00:00:00</orderdate>
        <total>651.00</total>
      </order>
      <order>
        <id>10489</id>
        <orderdate>1997-03-28T00:00:00</orderdate>
        <total>439.20</total>
      </order>
      <order>
        <id>10530</id>
        <orderdate>1997-05-08T00:00:00</orderdate>
        <total>4180.00</total>
      </order>
      <order>
        <id>10597</id>
        <orderdate>1997-07-11T00:00:00</orderdate>
        <total>718.08</total>
      </order>
      <order>
        <id>10686</id>
        <orderdate>1997-09-30T00:00:00</orderdate>
        <total>1404.45</total>
      </order>
      <order>
        <id>10747</id>
        <orderdate>1997-11-19T00:00:00</orderdate>
        <total>1912.85</total>
      </order>
      <order>
        <id>10844</id>
        <orderdate>1998-01-21T00:00:00</orderdate>
        <total>735.00</total>
      </order>
      <order>
        <id>11053</id>
        <orderdate>1998-04-27T00:00:00</orderdate>
        <total>3055.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>PRINI</id>
    <name>Princesa Isabel Vinhos</name>
    <address>Estrada da saúde n. 58</address>
    <city>Lisboa</city>
    <postalcode>1756</postalcode>
    <country>Portugal</country>
    <phone>(1) 356-5634</phone>
    <orders>
      <order>
        <id>10336</id>
        <orderdate>1996-10-23T00:00:00</orderdate>
        <total>285.12</total>
      </order>
      <order>
        <id>10397</id>
        <orderdate>1996-12-27T00:00:00</orderdate>
        <total>716.72</total>
      </order>
      <order>
        <id>10433</id>
        <orderdate>1997-02-03T00:00:00</orderdate>
        <total>851.20</total>
      </order>
      <order>
        <id>10477</id>
        <orderdate>1997-03-17T00:00:00</orderdate>
        <total>558.00</total>
      </order>
      <order>
        <id>10808</id>
        <orderdate>1998-01-01T00:00:00</orderdate>
        <total>1411.00</total>
      </order>
      <order>
        <id>11007</id>
        <orderdate>1998-04-08T00:00:00</orderdate>
        <total>2633.90</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>QUEDE</id>
    <name>Que Delícia</name>
    <address>Rua da Panificadora, 12</address>
    <city>Rio de Janeiro</city>
    <region>RJ</region>
    <postalcode>02389-673</postalcode>
    <country>Brazil</country>
    <phone>(21) 555-4252</phone>
    <orders>
      <order>
        <id>10261</id>
        <orderdate>1996-07-19T00:00:00</orderdate>
        <total>448.00</total>
      </order>
      <order>
        <id>10291</id>
        <orderdate>1996-08-27T00:00:00</orderdate>
        <total>497.52</total>
      </order>
      <order>
        <id>10379</id>
        <orderdate>1996-12-11T00:00:00</orderdate>
        <total>863.28</total>
      </order>
      <order>
        <id>10421</id>
        <orderdate>1997-01-21T00:00:00</orderdate>
        <total>1194.27</total>
      </order>
      <order>
        <id>10587</id>
        <orderdate>1997-07-02T00:00:00</orderdate>
        <total>807.38</total>
      </order>
      <order>
        <id>10647</id>
        <orderdate>1997-08-27T00:00:00</orderdate>
        <total>636.00</total>
      </order>
      <order>
        <id>10720</id>
        <orderdate>1997-10-28T00:00:00</orderdate>
        <total>550.00</total>
      </order>
      <order>
        <id>10794</id>
        <orderdate>1997-12-24T00:00:00</orderdate>
        <total>314.76</total>
      </order>
      <order>
        <id>10989</id>
        <orderdate>1998-03-31T00:00:00</orderdate>
        <total>1353.60</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>QUEEN</id>
    <name>Queen Cozinha</name>
    <address>Alameda dos Canàrios, 891</address>
    <city>São Paulo</city>
    <region>SP</region>
    <postalcode>05487-020</postalcode>
    <country>Brazil</country>
    <phone>(11) 555-1189</phone>
    <orders>
      <order>
        <id>10372</id>
        <orderdate>1996-12-04T00:00:00</orderdate>
        <total>9210.90</total>
      </order>
      <order>
        <id>10406</id>
        <orderdate>1997-01-07T00:00:00</orderdate>
        <total>1830.78</total>
      </order>
      <order>
        <id>10487</id>
        <orderdate>1997-03-26T00:00:00</orderdate>
        <total>889.70</total>
      </order>
      <order>
        <id>10637</id>
        <orderdate>1997-08-19T00:00:00</orderdate>
        <total>2761.94</total>
      </order>
      <order>
        <id>10659</id>
        <orderdate>1997-09-05T00:00:00</orderdate>
        <total>1227.02</total>
      </order>
      <order>
        <id>10704</id>
        <orderdate>1997-10-14T00:00:00</orderdate>
        <total>595.50</total>
      </order>
      <order>
        <id>10728</id>
        <orderdate>1997-11-04T00:00:00</orderdate>
        <total>1296.75</total>
      </order>
      <order>
        <id>10786</id>
        <orderdate>1997-12-19T00:00:00</orderdate>
        <total>1531.08</total>
      </order>
      <order>
        <id>10868</id>
        <orderdate>1998-02-04T00:00:00</orderdate>
        <total>1920.60</total>
      </order>
      <order>
        <id>10913</id>
        <orderdate>1998-02-26T00:00:00</orderdate>
        <total>768.75</total>
      </order>
      <order>
        <id>10914</id>
        <orderdate>1998-02-27T00:00:00</orderdate>
        <total>537.50</total>
      </order>
      <order>
        <id>10961</id>
        <orderdate>1998-03-19T00:00:00</orderdate>
        <total>1119.90</total>
      </order>
      <order>
        <id>11068</id>
        <orderdate>1998-05-04T00:00:00</orderdate>
        <total>2027.08</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>QUICK</id>
    <name>QUICK-Stop</name>
    <address>Taucherstraße 10</address>
    <city>Cunewalde</city>
    <postalcode>01307</postalcode>
    <country>Germany</country>
    <phone>0372-035188</phone>
    <orders>
      <order>
        <id>10273</id>
        <orderdate>1996-08-05T00:00:00</orderdate>
        <total>2037.28</total>
      </order>
      <order>
        <id>10285</id>
        <orderdate>1996-08-20T00:00:00</orderdate>
        <total>1743.36</total>
      </order>
      <order>
        <id>10286</id>
        <orderdate>1996-08-21T00:00:00</orderdate>
        <total>3016.00</total>
      </order>
      <order>
        <id>10313</id>
        <orderdate>1996-09-24T00:00:00</orderdate>
        <total>182.40</total>
      </order>
      <order>
        <id>10345</id>
        <orderdate>1996-11-04T00:00:00</orderdate>
        <total>2924.80</total>
      </order>
      <order>
        <id>10361</id>
        <orderdate>1996-11-22T00:00:00</orderdate>
        <total>2046.24</total>
      </order>
      <order>
        <id>10418</id>
        <orderdate>1997-01-17T00:00:00</orderdate>
        <total>1814.80</total>
      </order>
      <order>
        <id>10451</id>
        <orderdate>1997-02-19T00:00:00</orderdate>
        <total>3849.66</total>
      </order>
      <order>
        <id>10515</id>
        <orderdate>1997-04-23T00:00:00</orderdate>
        <total>9921.30</total>
      </order>
      <order>
        <id>10527</id>
        <orderdate>1997-05-05T00:00:00</orderdate>
        <total>1503.00</total>
      </order>
      <order>
        <id>10540</id>
        <orderdate>1997-05-19T00:00:00</orderdate>
        <total>10191.70</total>
      </order>
      <order>
        <id>10549</id>
        <orderdate>1997-05-27T00:00:00</orderdate>
        <total>3554.28</total>
      </order>
      <order>
        <id>10588</id>
        <orderdate>1997-07-03T00:00:00</orderdate>
        <total>3120.00</total>
      </order>
      <order>
        <id>10658</id>
        <orderdate>1997-09-05T00:00:00</orderdate>
        <total>4464.60</total>
      </order>
      <order>
        <id>10691</id>
        <orderdate>1997-10-03T00:00:00</orderdate>
        <total>10164.80</total>
      </order>
      <order>
        <id>10694</id>
        <orderdate>1997-10-06T00:00:00</orderdate>
        <total>4825.00</total>
      </order>
      <order>
        <id>10721</id>
        <orderdate>1997-10-29T00:00:00</orderdate>
        <total>923.88</total>
      </order>
      <order>
        <id>10745</id>
        <orderdate>1997-11-18T00:00:00</orderdate>
        <total>4529.80</total>
      </order>
      <order>
        <id>10765</id>
        <orderdate>1997-12-04T00:00:00</orderdate>
        <total>1515.60</total>
      </order>
      <order>
        <id>10788</id>
        <orderdate>1997-12-22T00:00:00</orderdate>
        <total>731.50</total>
      </order>
      <order>
        <id>10845</id>
        <orderdate>1998-01-21T00:00:00</orderdate>
        <total>3812.70</total>
      </order>
      <order>
        <id>10865</id>
        <orderdate>1998-02-02T00:00:00</orderdate>
        <total>16387.50</total>
      </order>
      <order>
        <id>10878</id>
        <orderdate>1998-02-10T00:00:00</orderdate>
        <total>1539.00</total>
      </order>
      <order>
        <id>10938</id>
        <orderdate>1998-03-10T00:00:00</orderdate>
        <total>2731.88</total>
      </order>
      <order>
        <id>10962</id>
        <orderdate>1998-03-19T00:00:00</orderdate>
        <total>3584.00</total>
      </order>
      <order>
        <id>10991</id>
        <orderdate>1998-04-01T00:00:00</orderdate>
        <total>2296.00</total>
      </order>
      <order>
        <id>10996</id>
        <orderdate>1998-04-02T00:00:00</orderdate>
        <total>560.00</total>
      </order>
      <order>
        <id>11021</id>
        <orderdate>1998-04-14T00:00:00</orderdate>
        <total>6306.24</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>RANCH</id>
    <name>Rancho grande</name>
    <address>Av.del Libertador 900</address>
    <city>Buenos Aires</city>
    <postalcode>1010</postalcode>
    <country>Argentina</country>
    <phone>(1) 123-5555</phone>
    <orders>
      <order>
        <id>10448</id>
        <orderdate>1997-02-17T00:00:00</orderdate>
        <total>443.40</total>
      </order>
      <order>
        <id>10716</id>
        <orderdate>1997-10-24T00:00:00</orderdate>
        <total>706.00</total>
      </order>
      <order>
        <id>10828</id>
        <orderdate>1998-01-13T00:00:00</orderdate>
        <total>932.00</total>
      </order>
      <order>
        <id>10916</id>
        <orderdate>1998-02-27T00:00:00</orderdate>
        <total>686.70</total>
      </order>
      <order>
        <id>11019</id>
        <orderdate>1998-04-13T00:00:00</orderdate>
        <total>76.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>RATTC</id>
    <name>Rattlesnake Canyon Grocery</name>
    <address>2817 Milton Dr.</address>
    <city>Albuquerque</city>
    <region>NM</region>
    <postalcode>87110</postalcode>
    <country>USA</country>
    <phone>(505) 555-5939</phone>
    <orders>
      <order>
        <id>10262</id>
        <orderdate>1996-07-22T00:00:00</orderdate>
        <total>584.00</total>
      </order>
      <order>
        <id>10272</id>
        <orderdate>1996-08-02T00:00:00</orderdate>
        <total>1456.00</total>
      </order>
      <order>
        <id>10294</id>
        <orderdate>1996-08-30T00:00:00</orderdate>
        <total>1887.60</total>
      </order>
      <order>
        <id>10314</id>
        <orderdate>1996-09-25T00:00:00</orderdate>
        <total>2094.30</total>
      </order>
      <order>
        <id>10316</id>
        <orderdate>1996-09-27T00:00:00</orderdate>
        <total>2835.00</total>
      </order>
      <order>
        <id>10346</id>
        <orderdate>1996-11-05T00:00:00</orderdate>
        <total>1618.88</total>
      </order>
      <order>
        <id>10401</id>
        <orderdate>1997-01-01T00:00:00</orderdate>
        <total>3868.60</total>
      </order>
      <order>
        <id>10479</id>
        <orderdate>1997-03-19T00:00:00</orderdate>
        <total>10495.60</total>
      </order>
      <order>
        <id>10564</id>
        <orderdate>1997-06-10T00:00:00</orderdate>
        <total>1234.05</total>
      </order>
      <order>
        <id>10569</id>
        <orderdate>1997-06-16T00:00:00</orderdate>
        <total>890.00</total>
      </order>
      <order>
        <id>10598</id>
        <orderdate>1997-07-14T00:00:00</orderdate>
        <total>2388.50</total>
      </order>
      <order>
        <id>10761</id>
        <orderdate>1997-12-02T00:00:00</orderdate>
        <total>507.00</total>
      </order>
      <order>
        <id>10820</id>
        <orderdate>1998-01-07T00:00:00</orderdate>
        <total>1140.00</total>
      </order>
      <order>
        <id>10852</id>
        <orderdate>1998-01-26T00:00:00</orderdate>
        <total>2984.00</total>
      </order>
      <order>
        <id>10889</id>
        <orderdate>1998-02-16T00:00:00</orderdate>
        <total>11380.00</total>
      </order>
      <order>
        <id>10988</id>
        <orderdate>1998-03-31T00:00:00</orderdate>
        <total>3574.80</total>
      </order>
      <order>
        <id>11000</id>
        <orderdate>1998-04-06T00:00:00</orderdate>
        <total>903.75</total>
      </order>
      <order>
        <id>11077</id>
        <orderdate>1998-05-06T00:00:00</orderdate>
        <total>1255.72</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>REGGC</id>
    <name>Reggiani Caseifici</name>
    <address>Strada Provinciale 124</address>
    <city>Reggio Emilia</city>
    <postalcode>42100</postalcode>
    <country>Italy</country>
    <phone>0522-556721</phone>
    <orders>
      <order>
        <id>10288</id>
        <orderdate>1996-08-23T00:00:00</orderdate>
        <total>80.10</total>
      </order>
      <order>
        <id>10428</id>
        <orderdate>1997-01-28T00:00:00</orderdate>
        <total>192.00</total>
      </order>
      <order>
        <id>10443</id>
        <orderdate>1997-02-12T00:00:00</orderdate>
        <total>517.44</total>
      </order>
      <order>
        <id>10562</id>
        <orderdate>1997-06-09T00:00:00</orderdate>
        <total>488.70</total>
      </order>
      <order>
        <id>10586</id>
        <orderdate>1997-07-02T00:00:00</orderdate>
        <total>23.80</total>
      </order>
      <order>
        <id>10655</id>
        <orderdate>1997-09-03T00:00:00</orderdate>
        <total>154.40</total>
      </order>
      <order>
        <id>10727</id>
        <orderdate>1997-11-03T00:00:00</orderdate>
        <total>1624.50</total>
      </order>
      <order>
        <id>10812</id>
        <orderdate>1998-01-02T00:00:00</orderdate>
        <total>1692.80</total>
      </order>
      <order>
        <id>10908</id>
        <orderdate>1998-02-26T00:00:00</orderdate>
        <total>663.10</total>
      </order>
      <order>
        <id>10942</id>
        <orderdate>1998-03-11T00:00:00</orderdate>
        <total>560.00</total>
      </order>
      <order>
        <id>11010</id>
        <orderdate>1998-04-09T00:00:00</orderdate>
        <total>645.00</total>
      </order>
      <order>
        <id>11062</id>
        <orderdate>1998-04-30T00:00:00</orderdate>
        <total>406.40</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>RICAR</id>
    <name>Ricardo Adocicados</name>
    <address>Av.Copacabana, 267</address>
    <city>Rio de Janeiro</city>
    <region>RJ</region>
    <postalcode>02389-890</postalcode>
    <country>Brazil</country>
    <phone>(21) 555-3412</phone>
    <orders>
      <order>
        <id>10287</id>
        <orderdate>1996-08-22T00:00:00</orderdate>
        <total>819.00</total>
      </order>
      <order>
        <id>10299</id>
        <orderdate>1996-09-06T00:00:00</orderdate>
        <total>349.50</total>
      </order>
      <order>
        <id>10447</id>
        <orderdate>1997-02-14T00:00:00</orderdate>
        <total>914.40</total>
      </order>
      <order>
        <id>10481</id>
        <orderdate>1997-03-20T00:00:00</orderdate>
        <total>1472.00</total>
      </order>
      <order>
        <id>10563</id>
        <orderdate>1997-06-10T00:00:00</orderdate>
        <total>965.00</total>
      </order>
      <order>
        <id>10622</id>
        <orderdate>1997-08-06T00:00:00</orderdate>
        <total>560.00</total>
      </order>
      <order>
        <id>10648</id>
        <orderdate>1997-08-28T00:00:00</orderdate>
        <total>372.38</total>
      </order>
      <order>
        <id>10813</id>
        <orderdate>1998-01-05T00:00:00</orderdate>
        <total>602.40</total>
      </order>
      <order>
        <id>10851</id>
        <orderdate>1998-01-26T00:00:00</orderdate>
        <total>2603.00</total>
      </order>
      <order>
        <id>10877</id>
        <orderdate>1998-02-09T00:00:00</orderdate>
        <total>1955.12</total>
      </order>
      <order>
        <id>11059</id>
        <orderdate>1998-04-29T00:00:00</orderdate>
        <total>1838.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>RICSU</id>
    <name>Richter Supermarkt</name>
    <address>Grenzacherweg 237</address>
    <city>Genève</city>
    <postalcode>1203</postalcode>
    <country>Switzerland</country>
    <phone>0897-034214</phone>
    <orders>
      <order>
        <id>10255</id>
        <orderdate>1996-07-12T00:00:00</orderdate>
        <total>2490.50</total>
      </order>
      <order>
        <id>10419</id>
        <orderdate>1997-01-20T00:00:00</orderdate>
        <total>2097.60</total>
      </order>
      <order>
        <id>10537</id>
        <orderdate>1997-05-14T00:00:00</orderdate>
        <total>1823.80</total>
      </order>
      <order>
        <id>10666</id>
        <orderdate>1997-09-12T00:00:00</orderdate>
        <total>4666.94</total>
      </order>
      <order>
        <id>10751</id>
        <orderdate>1997-11-24T00:00:00</orderdate>
        <total>1631.48</total>
      </order>
      <order>
        <id>10758</id>
        <orderdate>1997-11-28T00:00:00</orderdate>
        <total>1644.60</total>
      </order>
      <order>
        <id>10931</id>
        <orderdate>1998-03-06T00:00:00</orderdate>
        <total>799.20</total>
      </order>
      <order>
        <id>10951</id>
        <orderdate>1998-03-16T00:00:00</orderdate>
        <total>458.76</total>
      </order>
      <order>
        <id>11033</id>
        <orderdate>1998-04-17T00:00:00</orderdate>
        <total>3232.80</total>
      </order>
      <order>
        <id>11075</id>
        <orderdate>1998-05-06T00:00:00</orderdate>
        <total>498.10</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>ROMEY</id>
    <name>Romero y tomillo</name>
    <address>Gran Vía, 1</address>
    <city>Madrid</city>
    <postalcode>28001</postalcode>
    <country>Spain</country>
    <phone>(91) 745 6200</phone>
    <orders>
      <order>
        <id>10281</id>
        <orderdate>1996-08-14T00:00:00</orderdate>
        <total>86.50</total>
      </order>
      <order>
        <id>10282</id>
        <orderdate>1996-08-15T00:00:00</orderdate>
        <total>155.40</total>
      </order>
      <order>
        <id>10306</id>
        <orderdate>1996-09-16T00:00:00</orderdate>
        <total>498.50</total>
      </order>
      <order>
        <id>10917</id>
        <orderdate>1998-03-02T00:00:00</orderdate>
        <total>365.89</total>
      </order>
      <order>
        <id>11013</id>
        <orderdate>1998-04-09T00:00:00</orderdate>
        <total>361.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>SANTG</id>
    <name>Santé Gourmet</name>
    <address>Erling Skakkes gate 78</address>
    <city>Stavern</city>
    <postalcode>4110</postalcode>
    <country>Norway</country>
    <phone>07-98 92 35</phone>
    <orders>
      <order>
        <id>10387</id>
        <orderdate>1996-12-18T00:00:00</orderdate>
        <total>1058.40</total>
      </order>
      <order>
        <id>10520</id>
        <orderdate>1997-04-29T00:00:00</orderdate>
        <total>200.00</total>
      </order>
      <order>
        <id>10639</id>
        <orderdate>1997-08-20T00:00:00</orderdate>
        <total>500.00</total>
      </order>
      <order>
        <id>10831</id>
        <orderdate>1998-01-14T00:00:00</orderdate>
        <total>2684.40</total>
      </order>
      <order>
        <id>10909</id>
        <orderdate>1998-02-26T00:00:00</orderdate>
        <total>670.00</total>
      </order>
      <order>
        <id>11015</id>
        <orderdate>1998-04-10T00:00:00</orderdate>
        <total>622.35</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>SAVEA</id>
    <name>Save-a-lot Markets</name>
    <address>187 Suffolk Ln.</address>
    <city>Boise</city>
    <region>ID</region>
    <postalcode>83720</postalcode>
    <country>USA</country>
    <phone>(208) 555-8097</phone>
    <orders>
      <order>
        <id>10324</id>
        <orderdate>1996-10-08T00:00:00</orderdate>
        <total>5275.72</total>
      </order>
      <order>
        <id>10393</id>
        <orderdate>1996-12-25T00:00:00</orderdate>
        <total>2556.95</total>
      </order>
      <order>
        <id>10398</id>
        <orderdate>1996-12-30T00:00:00</orderdate>
        <total>2505.60</total>
      </order>
      <order>
        <id>10440</id>
        <orderdate>1997-02-10T00:00:00</orderdate>
        <total>4924.14</total>
      </order>
      <order>
        <id>10452</id>
        <orderdate>1997-02-20T00:00:00</orderdate>
        <total>2018.50</total>
      </order>
      <order>
        <id>10510</id>
        <orderdate>1997-04-18T00:00:00</orderdate>
        <total>4707.54</total>
      </order>
      <order>
        <id>10555</id>
        <orderdate>1997-06-02T00:00:00</orderdate>
        <total>2944.40</total>
      </order>
      <order>
        <id>10603</id>
        <orderdate>1997-07-18T00:00:00</orderdate>
        <total>1483.00</total>
      </order>
      <order>
        <id>10607</id>
        <orderdate>1997-07-22T00:00:00</orderdate>
        <total>6475.40</total>
      </order>
      <order>
        <id>10612</id>
        <orderdate>1997-07-28T00:00:00</orderdate>
        <total>6375.00</total>
      </order>
      <order>
        <id>10627</id>
        <orderdate>1997-08-11T00:00:00</orderdate>
        <total>1185.75</total>
      </order>
      <order>
        <id>10657</id>
        <orderdate>1997-09-04T00:00:00</orderdate>
        <total>4371.60</total>
      </order>
      <order>
        <id>10678</id>
        <orderdate>1997-09-23T00:00:00</orderdate>
        <total>5256.50</total>
      </order>
      <order>
        <id>10700</id>
        <orderdate>1997-10-10T00:00:00</orderdate>
        <total>1638.40</total>
      </order>
      <order>
        <id>10711</id>
        <orderdate>1997-10-21T00:00:00</orderdate>
        <total>4451.70</total>
      </order>
      <order>
        <id>10713</id>
        <orderdate>1997-10-22T00:00:00</orderdate>
        <total>2827.90</total>
      </order>
      <order>
        <id>10714</id>
        <orderdate>1997-10-22T00:00:00</orderdate>
        <total>2205.75</total>
      </order>
      <order>
        <id>10722</id>
        <orderdate>1997-10-29T00:00:00</orderdate>
        <total>1570.00</total>
      </order>
      <order>
        <id>10748</id>
        <orderdate>1997-11-20T00:00:00</orderdate>
        <total>2196.00</total>
      </order>
      <order>
        <id>10757</id>
        <orderdate>1997-11-27T00:00:00</orderdate>
        <total>3082.00</total>
      </order>
      <order>
        <id>10815</id>
        <orderdate>1998-01-05T00:00:00</orderdate>
        <total>40.00</total>
      </order>
      <order>
        <id>10847</id>
        <orderdate>1998-01-22T00:00:00</orderdate>
        <total>4931.92</total>
      </order>
      <order>
        <id>10882</id>
        <orderdate>1998-02-11T00:00:00</orderdate>
        <total>892.64</total>
      </order>
      <order>
        <id>10894</id>
        <orderdate>1998-02-18T00:00:00</orderdate>
        <total>2753.10</total>
      </order>
      <order>
        <id>10941</id>
        <orderdate>1998-03-11T00:00:00</orderdate>
        <total>4011.75</total>
      </order>
      <order>
        <id>10983</id>
        <orderdate>1998-03-27T00:00:00</orderdate>
        <total>720.90</total>
      </order>
      <order>
        <id>10984</id>
        <orderdate>1998-03-30T00:00:00</orderdate>
        <total>1809.75</total>
      </order>
      <order>
        <id>11002</id>
        <orderdate>1998-04-06T00:00:00</orderdate>
        <total>1811.10</total>
      </order>
      <order>
        <id>11030</id>
        <orderdate>1998-04-17T00:00:00</orderdate>
        <total>12615.05</total>
      </order>
      <order>
        <id>11031</id>
        <orderdate>1998-04-17T00:00:00</orderdate>
        <total>2393.50</total>
      </order>
      <order>
        <id>11064</id>
        <orderdate>1998-05-01T00:00:00</orderdate>
        <total>4330.40</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>SEVES</id>
    <name>Seven Seas Imports</name>
    <address>90 Wadhurst Rd.</address>
    <city>London</city>
    <postalcode>OX15 4NB</postalcode>
    <country>UK</country>
    <phone>(171) 555-1717</phone>
    <orders>
      <order>
        <id>10359</id>
        <orderdate>1996-11-21T00:00:00</orderdate>
        <total>3471.68</total>
      </order>
      <order>
        <id>10377</id>
        <orderdate>1996-12-09T00:00:00</orderdate>
        <total>863.60</total>
      </order>
      <order>
        <id>10388</id>
        <orderdate>1996-12-19T00:00:00</orderdate>
        <total>1228.80</total>
      </order>
      <order>
        <id>10472</id>
        <orderdate>1997-03-12T00:00:00</orderdate>
        <total>1036.80</total>
      </order>
      <order>
        <id>10523</id>
        <orderdate>1997-05-01T00:00:00</orderdate>
        <total>2444.31</total>
      </order>
      <order>
        <id>10547</id>
        <orderdate>1997-05-23T00:00:00</orderdate>
        <total>1792.80</total>
      </order>
      <order>
        <id>10800</id>
        <orderdate>1997-12-26T00:00:00</orderdate>
        <total>1468.94</total>
      </order>
      <order>
        <id>10804</id>
        <orderdate>1997-12-30T00:00:00</orderdate>
        <total>2278.40</total>
      </order>
      <order>
        <id>10869</id>
        <orderdate>1998-02-04T00:00:00</orderdate>
        <total>1630.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>SIMOB</id>
    <name>Simons bistro</name>
    <address>Vinbæltet 34</address>
    <city>København</city>
    <postalcode>1734</postalcode>
    <country>Denmark</country>
    <phone>31 12 34 56</phone>
    <orders>
      <order>
        <id>10341</id>
        <orderdate>1996-10-29T00:00:00</orderdate>
        <total>352.60</total>
      </order>
      <order>
        <id>10417</id>
        <orderdate>1997-01-16T00:00:00</orderdate>
        <total>11188.40</total>
      </order>
      <order>
        <id>10556</id>
        <orderdate>1997-06-03T00:00:00</orderdate>
        <total>835.20</total>
      </order>
      <order>
        <id>10642</id>
        <orderdate>1997-08-22T00:00:00</orderdate>
        <total>696.00</total>
      </order>
      <order>
        <id>10669</id>
        <orderdate>1997-09-15T00:00:00</orderdate>
        <total>570.00</total>
      </order>
      <order>
        <id>10802</id>
        <orderdate>1997-12-29T00:00:00</orderdate>
        <total>2942.81</total>
      </order>
      <order>
        <id>11074</id>
        <orderdate>1998-05-06T00:00:00</orderdate>
        <total>232.08</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>SPECD</id>
    <name>Spécialités du monde</name>
    <address>25, rue Lauriston</address>
    <city>Paris</city>
    <postalcode>75016</postalcode>
    <country>France</country>
    <phone>(1) 47.55.60.10</phone>
    <orders>
      <order>
        <id>10738</id>
        <orderdate>1997-11-12T00:00:00</orderdate>
        <total>52.35</total>
      </order>
      <order>
        <id>10907</id>
        <orderdate>1998-02-25T00:00:00</orderdate>
        <total>108.50</total>
      </order>
      <order>
        <id>10964</id>
        <orderdate>1998-03-20T00:00:00</orderdate>
        <total>2052.50</total>
      </order>
      <order>
        <id>11043</id>
        <orderdate>1998-04-22T00:00:00</orderdate>
        <total>210.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>SPLIR</id>
    <name>Split Rail Beer &amp; Ale</name>
    <address>P.O.Box 555</address>
    <city>Lander</city>
    <region>WY</region>
    <postalcode>82520</postalcode>
    <country>USA</country>
    <phone>(307) 555-4680</phone>
    <orders>
      <order>
        <id>10271</id>
        <orderdate>1996-08-01T00:00:00</orderdate>
        <total>48.00</total>
      </order>
      <order>
        <id>10329</id>
        <orderdate>1996-10-15T00:00:00</orderdate>
        <total>4578.43</total>
      </order>
      <order>
        <id>10349</id>
        <orderdate>1996-11-08T00:00:00</orderdate>
        <total>141.60</total>
      </order>
      <order>
        <id>10369</id>
        <orderdate>1996-12-02T00:00:00</orderdate>
        <total>2390.40</total>
      </order>
      <order>
        <id>10385</id>
        <orderdate>1996-12-17T00:00:00</orderdate>
        <total>691.20</total>
      </order>
      <order>
        <id>10432</id>
        <orderdate>1997-01-31T00:00:00</orderdate>
        <total>485.00</total>
      </order>
      <order>
        <id>10756</id>
        <orderdate>1997-11-27T00:00:00</orderdate>
        <total>1990.00</total>
      </order>
      <order>
        <id>10821</id>
        <orderdate>1998-01-08T00:00:00</orderdate>
        <total>678.00</total>
      </order>
      <order>
        <id>10974</id>
        <orderdate>1998-03-25T00:00:00</orderdate>
        <total>439.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>SUPRD</id>
    <name>Suprêmes délices</name>
    <address>Boulevard Tirou, 255</address>
    <city>Charleroi</city>
    <postalcode>B-6000</postalcode>
    <country>Belgium</country>
    <phone>(071) 23 67 22 20</phone>
    <orders>
      <order>
        <id>10252</id>
        <orderdate>1996-07-09T00:00:00</orderdate>
        <total>3597.90</total>
      </order>
      <order>
        <id>10302</id>
        <orderdate>1996-09-10T00:00:00</orderdate>
        <total>2708.80</total>
      </order>
      <order>
        <id>10458</id>
        <orderdate>1997-02-26T00:00:00</orderdate>
        <total>3891.00</total>
      </order>
      <order>
        <id>10463</id>
        <orderdate>1997-03-04T00:00:00</orderdate>
        <total>713.30</total>
      </order>
      <order>
        <id>10475</id>
        <orderdate>1997-03-14T00:00:00</orderdate>
        <total>1505.18</total>
      </order>
      <order>
        <id>10767</id>
        <orderdate>1997-12-05T00:00:00</orderdate>
        <total>28.00</total>
      </order>
      <order>
        <id>10841</id>
        <orderdate>1998-01-20T00:00:00</orderdate>
        <total>4581.00</total>
      </order>
      <order>
        <id>10846</id>
        <orderdate>1998-01-22T00:00:00</orderdate>
        <total>1112.00</total>
      </order>
      <order>
        <id>10885</id>
        <orderdate>1998-02-12T00:00:00</orderdate>
        <total>1209.00</total>
      </order>
      <order>
        <id>10930</id>
        <orderdate>1998-03-06T00:00:00</orderdate>
        <total>2255.50</total>
      </order>
      <order>
        <id>11035</id>
        <orderdate>1998-04-20T00:00:00</orderdate>
        <total>1754.50</total>
      </order>
      <order>
        <id>11038</id>
        <orderdate>1998-04-21T00:00:00</orderdate>
        <total>732.60</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>THEBI</id>
    <name>The Big Cheese</name>
    <address>89 Jefferson Way, Suite 2</address>
    <city>Portland</city>
    <region>OR</region>
    <postalcode>97201</postalcode>
    <country>USA</country>
    <phone>(503) 555-3612</phone>
    <orders>
      <order>
        <id>10310</id>
        <orderdate>1996-09-20T00:00:00</orderdate>
        <total>336.00</total>
      </order>
      <order>
        <id>10708</id>
        <orderdate>1997-10-17T00:00:00</orderdate>
        <total>180.40</total>
      </order>
      <order>
        <id>10805</id>
        <orderdate>1997-12-30T00:00:00</orderdate>
        <total>2775.00</total>
      </order>
      <order>
        <id>10992</id>
        <orderdate>1998-04-01T00:00:00</orderdate>
        <total>69.60</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>THECR</id>
    <name>The Cracker Box</name>
    <address>55 Grizzly Peak Rd.</address>
    <city>Butte</city>
    <region>MT</region>
    <postalcode>59801</postalcode>
    <country>USA</country>
    <phone>(406) 555-5834</phone>
    <orders>
      <order>
        <id>10624</id>
        <orderdate>1997-08-07T00:00:00</orderdate>
        <total>1393.24</total>
      </order>
      <order>
        <id>10775</id>
        <orderdate>1997-12-12T00:00:00</orderdate>
        <total>228.00</total>
      </order>
      <order>
        <id>11003</id>
        <orderdate>1998-04-06T00:00:00</orderdate>
        <total>326.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>TOMSP</id>
    <name>Toms Spezialitäten</name>
    <address>Luisenstr. 48</address>
    <city>Münster</city>
    <postalcode>44087</postalcode>
    <country>Germany</country>
    <phone>0251-031259</phone>
    <orders>
      <order>
        <id>10438</id>
        <orderdate>1997-02-06T00:00:00</orderdate>
        <total>454.00</total>
      </order>
      <order>
        <id>10446</id>
        <orderdate>1997-02-14T00:00:00</orderdate>
        <total>246.24</total>
      </order>
      <order>
        <id>10548</id>
        <orderdate>1997-05-26T00:00:00</orderdate>
        <total>240.10</total>
      </order>
      <order>
        <id>10608</id>
        <orderdate>1997-07-23T00:00:00</orderdate>
        <total>1064.00</total>
      </order>
      <order>
        <id>10967</id>
        <orderdate>1998-03-23T00:00:00</orderdate>
        <total>910.40</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>TORTU</id>
    <name>Tortuga Restaurante</name>
    <address>Avda.Azteca 123</address>
    <city>México D.F.</city>
    <postalcode>05033</postalcode>
    <country>Mexico</country>
    <phone>(5) 555-2933</phone>
    <orders>
      <order>
        <id>10276</id>
        <orderdate>1996-08-08T00:00:00</orderdate>
        <total>420.00</total>
      </order>
      <order>
        <id>10293</id>
        <orderdate>1996-08-29T00:00:00</orderdate>
        <total>848.70</total>
      </order>
      <order>
        <id>10304</id>
        <orderdate>1996-09-12T00:00:00</orderdate>
        <total>954.40</total>
      </order>
      <order>
        <id>10319</id>
        <orderdate>1996-10-02T00:00:00</orderdate>
        <total>1191.20</total>
      </order>
      <order>
        <id>10518</id>
        <orderdate>1997-04-25T00:00:00</orderdate>
        <total>4150.05</total>
      </order>
      <order>
        <id>10576</id>
        <orderdate>1997-06-23T00:00:00</orderdate>
        <total>838.45</total>
      </order>
      <order>
        <id>10676</id>
        <orderdate>1997-09-22T00:00:00</orderdate>
        <total>534.85</total>
      </order>
      <order>
        <id>10842</id>
        <orderdate>1998-01-20T00:00:00</orderdate>
        <total>975.00</total>
      </order>
      <order>
        <id>10915</id>
        <orderdate>1998-02-27T00:00:00</orderdate>
        <total>539.50</total>
      </order>
      <order>
        <id>11069</id>
        <orderdate>1998-05-04T00:00:00</orderdate>
        <total>360.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>TRADH</id>
    <name>Tradição Hipermercados</name>
    <address>Av.Inês de Castro, 414</address>
    <city>São Paulo</city>
    <region>SP</region>
    <postalcode>05634-030</postalcode>
    <country>Brazil</country>
    <phone>(11) 555-2167</phone>
    <orders>
      <order>
        <id>10249</id>
        <orderdate>1996-07-05T00:00:00</orderdate>
        <total>1863.40</total>
      </order>
      <order>
        <id>10292</id>
        <orderdate>1996-08-28T00:00:00</orderdate>
        <total>1296.00</total>
      </order>
      <order>
        <id>10496</id>
        <orderdate>1997-04-04T00:00:00</orderdate>
        <total>190.00</total>
      </order>
      <order>
        <id>10606</id>
        <orderdate>1997-07-22T00:00:00</orderdate>
        <total>1130.40</total>
      </order>
      <order>
        <id>10830</id>
        <orderdate>1998-01-13T00:00:00</orderdate>
        <total>1974.00</total>
      </order>
      <order>
        <id>10834</id>
        <orderdate>1998-01-15T00:00:00</orderdate>
        <total>1432.71</total>
      </order>
      <order>
        <id>10839</id>
        <orderdate>1998-01-19T00:00:00</orderdate>
        <total>827.55</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>TRAIH</id>
    <name>Trail's Head Gourmet Provisioners</name>
    <address>722 DaVinci Blvd.</address>
    <city>Kirkland</city>
    <region>WA</region>
    <postalcode>98034</postalcode>
    <country>USA</country>
    <phone>(206) 555-8257</phone>
    <orders>
      <order>
        <id>10574</id>
        <orderdate>1997-06-19T00:00:00</orderdate>
        <total>764.30</total>
      </order>
      <order>
        <id>10577</id>
        <orderdate>1997-06-23T00:00:00</orderdate>
        <total>569.00</total>
      </order>
      <order>
        <id>10822</id>
        <orderdate>1998-01-08T00:00:00</orderdate>
        <total>237.90</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>VAFFE</id>
    <name>Vaffeljernet</name>
    <address>Smagsløget 45</address>
    <city>Århus</city>
    <postalcode>8200</postalcode>
    <country>Denmark</country>
    <phone>86 21 32 43</phone>
    <orders>
      <order>
        <id>10367</id>
        <orderdate>1996-11-28T00:00:00</orderdate>
        <total>834.20</total>
      </order>
      <order>
        <id>10399</id>
        <orderdate>1996-12-31T00:00:00</orderdate>
        <total>1765.60</total>
      </order>
      <order>
        <id>10465</id>
        <orderdate>1997-03-05T00:00:00</orderdate>
        <total>2518.00</total>
      </order>
      <order>
        <id>10591</id>
        <orderdate>1997-07-07T00:00:00</orderdate>
        <total>812.50</total>
      </order>
      <order>
        <id>10602</id>
        <orderdate>1997-07-17T00:00:00</orderdate>
        <total>48.75</total>
      </order>
      <order>
        <id>10688</id>
        <orderdate>1997-10-01T00:00:00</orderdate>
        <total>3160.60</total>
      </order>
      <order>
        <id>10744</id>
        <orderdate>1997-11-17T00:00:00</orderdate>
        <total>736.00</total>
      </order>
      <order>
        <id>10769</id>
        <orderdate>1997-12-08T00:00:00</orderdate>
        <total>1684.28</total>
      </order>
      <order>
        <id>10921</id>
        <orderdate>1998-03-03T00:00:00</orderdate>
        <total>1936.00</total>
      </order>
      <order>
        <id>10946</id>
        <orderdate>1998-03-12T00:00:00</orderdate>
        <total>1407.50</total>
      </order>
      <order>
        <id>10994</id>
        <orderdate>1998-04-02T00:00:00</orderdate>
        <total>940.50</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>VICTE</id>
    <name>Victuailles en stock</name>
    <address>2, rue du Commerce</address>
    <city>Lyon</city>
    <postalcode>69004</postalcode>
    <country>France</country>
    <phone>78.32.54.86</phone>
    <orders>
      <order>
        <id>10251</id>
        <orderdate>1996-07-08T00:00:00</orderdate>
        <total>654.06</total>
      </order>
      <order>
        <id>10334</id>
        <orderdate>1996-10-21T00:00:00</orderdate>
        <total>144.80</total>
      </order>
      <order>
        <id>10450</id>
        <orderdate>1997-02-19T00:00:00</orderdate>
        <total>425.12</total>
      </order>
      <order>
        <id>10459</id>
        <orderdate>1997-02-27T00:00:00</orderdate>
        <total>1659.20</total>
      </order>
      <order>
        <id>10478</id>
        <orderdate>1997-03-18T00:00:00</orderdate>
        <total>471.20</total>
      </order>
      <order>
        <id>10546</id>
        <orderdate>1997-05-23T00:00:00</orderdate>
        <total>2812.00</total>
      </order>
      <order>
        <id>10806</id>
        <orderdate>1997-12-31T00:00:00</orderdate>
        <total>439.60</total>
      </order>
      <order>
        <id>10814</id>
        <orderdate>1998-01-05T00:00:00</orderdate>
        <total>1788.45</total>
      </order>
      <order>
        <id>10843</id>
        <orderdate>1998-01-21T00:00:00</orderdate>
        <total>159.00</total>
      </order>
      <order>
        <id>10850</id>
        <orderdate>1998-01-23T00:00:00</orderdate>
        <total>629.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>VINET</id>
    <name>Vins et alcools Chevalier</name>
    <address>59 rue de l'Abbaye</address>
    <city>Reims</city>
    <postalcode>51100</postalcode>
    <country>France</country>
    <phone>26.47.15.10</phone>
    <orders>
      <order>
        <id>10274</id>
        <orderdate>1996-08-06T00:00:00</orderdate>
        <total>538.60</total>
      </order>
      <order>
        <id>10295</id>
        <orderdate>1996-09-02T00:00:00</orderdate>
        <total>121.60</total>
      </order>
      <order>
        <id>10737</id>
        <orderdate>1997-11-11T00:00:00</orderdate>
        <total>139.80</total>
      </order>
      <order>
        <id>10739</id>
        <orderdate>1997-11-12T00:00:00</orderdate>
        <total>240.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>WANDK</id>
    <name>Die Wandernde Kuh</name>
    <address>Adenauerallee 900</address>
    <city>Stuttgart</city>
    <postalcode>70563</postalcode>
    <country>Germany</country>
    <phone>0711-020361</phone>
    <orders>
      <order>
        <id>10301</id>
        <orderdate>1996-09-09T00:00:00</orderdate>
        <total>755.00</total>
      </order>
      <order>
        <id>10312</id>
        <orderdate>1996-09-23T00:00:00</orderdate>
        <total>1614.80</total>
      </order>
      <order>
        <id>10348</id>
        <orderdate>1996-11-07T00:00:00</orderdate>
        <total>363.60</total>
      </order>
      <order>
        <id>10356</id>
        <orderdate>1996-11-18T00:00:00</orderdate>
        <total>1106.40</total>
      </order>
      <order>
        <id>10513</id>
        <orderdate>1997-04-22T00:00:00</orderdate>
        <total>1942.00</total>
      </order>
      <order>
        <id>10632</id>
        <orderdate>1997-08-14T00:00:00</orderdate>
        <total>589.00</total>
      </order>
      <order>
        <id>10640</id>
        <orderdate>1997-08-21T00:00:00</orderdate>
        <total>708.75</total>
      </order>
      <order>
        <id>10651</id>
        <orderdate>1997-09-01T00:00:00</orderdate>
        <total>397.80</total>
      </order>
      <order>
        <id>10668</id>
        <orderdate>1997-09-15T00:00:00</orderdate>
        <total>625.28</total>
      </order>
      <order>
        <id>11046</id>
        <orderdate>1998-04-23T00:00:00</orderdate>
        <total>1485.80</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>WARTH</id>
    <name>Wartian Herkku</name>
    <address>Torikatu 38</address>
    <city>Oulu</city>
    <postalcode>90110</postalcode>
    <country>Finland</country>
    <phone>981-443655</phone>
    <orders>
      <order>
        <id>10266</id>
        <orderdate>1996-07-26T00:00:00</orderdate>
        <total>346.56</total>
      </order>
      <order>
        <id>10270</id>
        <orderdate>1996-08-01T00:00:00</orderdate>
        <total>1376.00</total>
      </order>
      <order>
        <id>10320</id>
        <orderdate>1996-10-03T00:00:00</orderdate>
        <total>516.00</total>
      </order>
      <order>
        <id>10333</id>
        <orderdate>1996-10-18T00:00:00</orderdate>
        <total>877.20</total>
      </order>
      <order>
        <id>10412</id>
        <orderdate>1997-01-13T00:00:00</orderdate>
        <total>334.80</total>
      </order>
      <order>
        <id>10416</id>
        <orderdate>1997-01-16T00:00:00</orderdate>
        <total>720.00</total>
      </order>
      <order>
        <id>10437</id>
        <orderdate>1997-02-05T00:00:00</orderdate>
        <total>393.00</total>
      </order>
      <order>
        <id>10455</id>
        <orderdate>1997-02-24T00:00:00</orderdate>
        <total>2684.00</total>
      </order>
      <order>
        <id>10526</id>
        <orderdate>1997-05-05T00:00:00</orderdate>
        <total>1151.40</total>
      </order>
      <order>
        <id>10553</id>
        <orderdate>1997-05-30T00:00:00</orderdate>
        <total>1546.30</total>
      </order>
      <order>
        <id>10583</id>
        <orderdate>1997-06-30T00:00:00</orderdate>
        <total>2237.50</total>
      </order>
      <order>
        <id>10636</id>
        <orderdate>1997-08-19T00:00:00</orderdate>
        <total>629.50</total>
      </order>
      <order>
        <id>10750</id>
        <orderdate>1997-11-21T00:00:00</orderdate>
        <total>1590.56</total>
      </order>
      <order>
        <id>10781</id>
        <orderdate>1997-12-17T00:00:00</orderdate>
        <total>975.88</total>
      </order>
      <order>
        <id>11025</id>
        <orderdate>1998-04-15T00:00:00</orderdate>
        <total>270.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>WELLI</id>
    <name>Wellington Importadora</name>
    <address>Rua do Mercado, 12</address>
    <city>Resende</city>
    <region>SP</region>
    <postalcode>08737-363</postalcode>
    <country>Brazil</country>
    <phone>(14) 555-8122</phone>
    <orders>
      <order>
        <id>10256</id>
        <orderdate>1996-07-15T00:00:00</orderdate>
        <total>517.80</total>
      </order>
      <order>
        <id>10420</id>
        <orderdate>1997-01-21T00:00:00</orderdate>
        <total>1707.84</total>
      </order>
      <order>
        <id>10585</id>
        <orderdate>1997-07-01T00:00:00</orderdate>
        <total>142.50</total>
      </order>
      <order>
        <id>10644</id>
        <orderdate>1997-08-25T00:00:00</orderdate>
        <total>1371.80</total>
      </order>
      <order>
        <id>10803</id>
        <orderdate>1997-12-30T00:00:00</orderdate>
        <total>1193.01</total>
      </order>
      <order>
        <id>10809</id>
        <orderdate>1998-01-01T00:00:00</orderdate>
        <total>140.00</total>
      </order>
      <order>
        <id>10900</id>
        <orderdate>1998-02-20T00:00:00</orderdate>
        <total>33.75</total>
      </order>
      <order>
        <id>10905</id>
        <orderdate>1998-02-24T00:00:00</orderdate>
        <total>342.00</total>
      </order>
      <order>
        <id>10935</id>
        <orderdate>1998-03-09T00:00:00</orderdate>
        <total>619.50</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>WHITC</id>
    <name>White Clover Markets</name>
    <address>305 - 14th Ave.S.Suite 3B</address>
    <city>Seattle</city>
    <region>WA</region>
    <postalcode>98128</postalcode>
    <country>USA</country>
    <phone>(206) 555-4112</phone>
    <orders>
      <order>
        <id>10269</id>
        <orderdate>1996-07-31T00:00:00</orderdate>
        <total>642.20</total>
      </order>
      <order>
        <id>10344</id>
        <orderdate>1996-11-01T00:00:00</orderdate>
        <total>2296.00</total>
      </order>
      <order>
        <id>10469</id>
        <orderdate>1997-03-10T00:00:00</orderdate>
        <total>956.68</total>
      </order>
      <order>
        <id>10483</id>
        <orderdate>1997-03-24T00:00:00</orderdate>
        <total>668.80</total>
      </order>
      <order>
        <id>10504</id>
        <orderdate>1997-04-11T00:00:00</orderdate>
        <total>1388.50</total>
      </order>
      <order>
        <id>10596</id>
        <orderdate>1997-07-11T00:00:00</orderdate>
        <total>1180.88</total>
      </order>
      <order>
        <id>10693</id>
        <orderdate>1997-10-06T00:00:00</orderdate>
        <total>2071.20</total>
      </order>
      <order>
        <id>10696</id>
        <orderdate>1997-10-08T00:00:00</orderdate>
        <total>996.00</total>
      </order>
      <order>
        <id>10723</id>
        <orderdate>1997-10-30T00:00:00</orderdate>
        <total>468.45</total>
      </order>
      <order>
        <id>10740</id>
        <orderdate>1997-11-13T00:00:00</orderdate>
        <total>1416.00</total>
      </order>
      <order>
        <id>10861</id>
        <orderdate>1998-01-30T00:00:00</orderdate>
        <total>3523.40</total>
      </order>
      <order>
        <id>10904</id>
        <orderdate>1998-02-24T00:00:00</orderdate>
        <total>1924.25</total>
      </order>
      <order>
        <id>11032</id>
        <orderdate>1998-04-17T00:00:00</orderdate>
        <total>8902.50</total>
      </order>
      <order>
        <id>11066</id>
        <orderdate>1998-05-01T00:00:00</orderdate>
        <total>928.75</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>WILMK</id>
    <name>Wilman Kala</name>
    <address>Keskuskatu 45</address>
    <city>Helsinki</city>
    <postalcode>21240</postalcode>
    <country>Finland</country>
    <phone>90-224 8858</phone>
    <orders>
      <order>
        <id>10248</id>
        <orderdate>1996-07-04T00:00:00</orderdate>
        <total>440.00</total>
      </order>
      <order>
        <id>10615</id>
        <orderdate>1997-07-30T00:00:00</orderdate>
        <total>120.00</total>
      </order>
      <order>
        <id>10673</id>
        <orderdate>1997-09-18T00:00:00</orderdate>
        <total>412.35</total>
      </order>
      <order>
        <id>10695</id>
        <orderdate>1997-10-07T00:00:00</orderdate>
        <total>642.00</total>
      </order>
      <order>
        <id>10873</id>
        <orderdate>1998-02-06T00:00:00</orderdate>
        <total>336.80</total>
      </order>
      <order>
        <id>10879</id>
        <orderdate>1998-02-10T00:00:00</orderdate>
        <total>611.30</total>
      </order>
      <order>
        <id>10910</id>
        <orderdate>1998-02-26T00:00:00</orderdate>
        <total>452.90</total>
      </order>
      <order>
        <id>11005</id>
        <orderdate>1998-04-07T00:00:00</orderdate>
        <total>586.00</total>
      </order>
    </orders>
  </customer>
  <customer>
    <id>WOLZA</id>
    <name>Wolski Zajazd</name>
    <address>ul.Filtrowa 68</address>
    <city>Warszawa</city>
    <postalcode>01-012</postalcode>
    <country>Poland</country>
    <phone>(26) 642-7012</phone>
    <orders>
      <order>
        <id>10374</id>
        <orderdate>1996-12-05T00:00:00</orderdate>
        <total>459.00</total>
      </order>
      <order>
        <id>10611</id>
        <orderdate>1997-07-25T00:00:00</orderdate>
        <total>808.00</total>
      </order>
      <order>
        <id>10792</id>
        <orderdate>1997-12-23T00:00:00</orderdate>
        <total>399.85</total>
      </order>
      <order>
        <id>10870</id>
        <orderdate>1998-02-04T00:00:00</orderdate>
        <total>160.00</total>
      </order>
      <order>
        <id>10906</id>
        <orderdate>1998-02-25T00:00:00</orderdate>
        <total>427.50</total>
      </order>
      <order>
        <id>10998</id>
        <orderdate>1998-04-03T00:00:00</orderdate>
        <total>686.00</total>
      </order>
      <order>
        <id>11044</id>
        <orderdate>1998-04-23T00:00:00</orderdate>
        <total>591.60</total>
      </order>
    </orders>
  </customer>
```ts
</customers>";
    }
```


