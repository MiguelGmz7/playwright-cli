@products
Feature: Products

    Background: 
        Given We are login as standar_user in the products 

    
    Scenario Outline: We include a single product in the cart
        When we click the add to cart button of a "<product>"
        And click in the cart icon
        Then a new item should be displayed in Your Cart with the title "<product>" and correct pricing
        When we click the checkout button
        And input "testing" in First Name
        And input "testing" in the Last Name
        And input "testing" in the Zip/Postal Code
        And click the Continue button
        Then a new item should be displayed in Checkout: Overview with the title "<product>" and correct pricing
        When we click the finish button
        Then a "Thank you for your order!" message should be displayed

        Examples:
            | product                           |
            | Sauce Labs Backpack               |
            | Sauce Labs Bike Light             |
            | Sauce Labs Bolt T-Shirt           |
            | Sauce Labs Fleece Jacket          |
            | Sauce Labs Onesie                 |
            | Test.allTheThings() T-Shirt (Red) |
