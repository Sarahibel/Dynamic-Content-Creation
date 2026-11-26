Reflection Questions

1- How did you dynamically create and append new elements to the DOM?

=> I used createElement to make a list item and a Remove button each time "Add Product" is clicked. Then I used appendChild to put the button inside the item and the item inside the cart list.

2- What steps did you take to ensure accurate updates to the total price?

=> I used one function, updateTotalPrice, to change the total. I pass in the price when adding and the negative price when removing. Each item stores its price in dataset.price, so removal subtracts the right amount.

3- How did you handle invalid input for product name or price?

=> Before I added validation, an empty price gave me NaN (Not a Number), and an item like "- $NaN" was added to the cart. To fix it, I added an if statement that checks whether the name is empty (using .trim() so spaces count as empty), the price is not a valid number, or the price is zero or less. If any check is true, I show an alert and use return to stop the function before it changes the cart or the total.

4- What challenges did you face when implementing the remove functionality?

=> The Remove button didn't appear at first because my code used a span I never created, which caused an error. I fixed it by reading the Console error, and I also removed duplicate lines that added the total twice.
