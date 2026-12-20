@login 
Feature: Login

    Background: 
        Given the user is on the Sauce Demo login page

    @negative @foo
    Scenario: Login fails when password is empty
        When the user logs in with username "standard_user" and "" as password
        Then the error "Epic sadface: Password is required" is displayed

    @positive @foo
    Scenario: Login is correct when password is not empty 
        When the user logs in with username "standard_user" and "secret_sauce" as password
        Then the user is correctly loged into the app

    @parameterisation
    Scenario Outline: Login with the full list of users
        When the user logs in with username "<username>" and "<password>" as password
        Then the user is correctly loged into the app

        Examples:
            | username      | password     |
            | standard_user | secret_sauce |
            | problem_user  | secret_sauce |
            | error_user    | secret_sauce |
            | visual_user   | secret_sauce |