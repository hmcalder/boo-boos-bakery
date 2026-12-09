# Boo Boo's Bakery 

## Setup instructions

1. Clone the GitHub Repository
2. Open this project in your personal VS Code. 
3. Install dependencies (Next.js): npm install
4. Create a .env file that is in the root directory.
5. Add the DATABASE_URL variable with the Neon PostgreSQL connection string. 
6. Start the server: npm run dev
7. open http://localhost:3000 in your browser to view the page. 


## Deployed URL 

https://boo-boos-bakery.onrender.com/


## Design Choices 

I chose Next.js for this project because it allows me to build the frontend as well as the backend within one project. For the websites pages and interactive featers, I used React. Next.js was also used for API routes to handle the cosumers orders, authentication, and order manegment. 

I used PostgreSQL with Neon to store the costomer accounts, login sessions, bakery gallery photo information, and customer orders. All of this information was put into seperate tables to be easily accessed and managed.  

For the design of the website, I met with my sister and she explained how she wanted the pages laid out and which colors she uses in her bakery. She chose light blues, light pinks, and a bubbly design to reflect her bakery's style.


## Challenges

One challenge that I came across while developing this website was implementing authentication to users. I had to figure out how to allow customers to register, log in, and log out while keeping trach of their session. How I managed this was by creating API routes for authentication as well as using a sessions table in PostgreSQL. One extra thing that I did was make it so that only my sister could access the Admin Dashboard.

Connecting the frontend to the backend and databse was another thing that I struggled with. Costumers are able to log into their account and see their previous orders as well as the progress made on them. 

I thoroughly tested the connections between the frontend, backend, and PostreSQL tables to make sure that the aplication was working correctly. 


## Learning Outcomes 

While completed this project, I learned more about the differences about fronend, backend and databses and how they work together to make a full- stack website. Specifically, how the frontend and backend parts to a website can call and alter a databse with SQL. 

I learned more about React, API routes, PostgreSQL, and built my first full stack-application using Next.js, which runs on Node.js. I also learned how to create a login and track sessions using a database. I also learned how to check to see who is logged in allowig me to create a page just for the administrators. 

This project also gave me more experience deploying my project on Render and allowing it to be accessed by other people. 

## Future Work 

If I had more time to work on this project, I would make it so that an email would be sent to the costumer as well as my sister when an order was placed. With how the website is currently designed, my sister has to manually check her orders to see if a new order has been placed. 

I would also organize her order cards so that all of the categories would show up together and a designated section. 

Adding a payment option to the website is also something that I hope to eventually add as an option for the costumers. That way my sister does not have to manually keep track of who has paid and who has not. 


## AI Acknowledgement 

Throughout the project, I used ChatGPT with useful naming assistance, debugging and file organization. I also used it to generate xcolors for my CSS page. 