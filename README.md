# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


1. created vite+react app  using npm create vite@latest devTinder-web -- --template react
2. install tailwind css using npm i -D tailwindcss postcss autoprefixer npx tailwindcss init -p
3. intsall daisy ui npm i -D daisyui@latest
4. rafce - react arrow function export component and use < and type something to get suggestions while building blocks
5. npm i react-router-dom and test routes
    Body
        NavBar
        Route=/ => Feed
        Route=/login => Login
        Route=/connections => Connections
        Route=/profile => Profile
6. Create Login Page
7. Install axios, install cors in backend==>> add middleware to with configuration: origin, credentials:true
8. whenever you make api call pass withCredentials: true
9. install redux toolkit using npm i @reduxjs/toolkit react-redux =>configureStore => Provider =>createSlice =>add reducer to store
10 jsconfig.json added and typescrit restart extension done for proper suggestions


# Deployment
- singup on aws
- launch instance
- create key value pair
- modify permsissions using chmod 400 <secret>.pem
- connect using ssh -i "devTinder-secret.pem" ubuntu@ec2-16-176-145-197.ap-southeast-2.compute.amazonaws.com
- Install node version
- git clone apps
- cd <FrontendAPP> and do npm i and npm run build
- do sudo apt update to update dependencies
- do sudo apt install nginx
- do sudo systemctl start nginx and sudo systemctl enable nginx
- copy code from dist(build files) to /var/www/html using scp -r dist/* /var/www/html if permission denies add sudo at start (-r means recursively)
- enable port 80 of your instance and test with http from public IP addrress

# Backend
- changed password
-allowed ec2 instance public IP on mongodb server
- install pm2 package globally inside that ssh for 24/7 to run the application
- start process by running -->>> pm2 start npm -- start
- pm2 logs, pm2 flush npm where npm is name of application got from pm2 logs
- npm is worst naming convention update by pm2 stop npm and pm2 delete npm   ( if already deloyed----- pm2 stop devtinder-backend
) and  pm2 start npm --name "devtinder-backend" -- start
- path to nginix confif suod nano /etc/nginx/sites-available/default
- extra configs for host ![alt text](image-1.png)
- after tis do restart ngingx using sudo systemctl restart nginx and test http://16.176.145.197/api/feed
- modify baseurl in frontend to /api


# nginx 404 error issue
- problem: opening http://<domain>/ works, but refreshing (or opening directly) a page like /profile, /connections, /premium or /chat/<id> shows nginx "404 Not Found"
- why: this is a single page app (react-router), only / (index.html) really exists as a file in /var/www/html
  - /profile is handled by react-router in the browser, but on refresh the request goes to nginx first, nginx looks for the file /var/www/html/profile, does not find it and returns 404
- fix: tell nginx to send index.html for every path that is not a real file, so react-router can handle it
  - sudo nano /etc/nginx/sites-available/default
  - inside the server block add / change:
```
location / {
    try_files $uri $uri/ /index.html;
}
```
  - test the config: sudo nginx -t
  - restart: sudo systemctl restart nginx
- if restart fails with "Job for nginx.service failed because the control process exited with error code" the config file has an error (nginx is down until it is fixed)
  - sudo nginx -t  --> shows the file and line number of the error (missing ; or }, duplicate location /, etc.)
  - sudo journalctl -xeu nginx.service  --> shows more details from the nginx logs
  - fix the line with sudo nano /etc/nginx/sites-available/default, run sudo nginx -t again until it says syntax is ok, then restart nginx
- do NOT put this inside location /api/ (api calls must still go to node)
- other 404 causes to check
  - /api/... gives 404: proxy_pass needs the trailing slash so /api is removed before node gets it: location /api/ { proxy_pass http://127.0.0.1:3000/; }  (node routes are /login, not /api/login)
  - everything gives 404: build files not copied, run npm run build and scp -r dist/* /var/www/html again, and check root /var/www/html; is set in the server block
  - old page after deploy: hard refresh (ctrl + shift + r) because the browser caches the old index.html


# custom domain  name

- purchase domain name from godaddy
- sgnup on cloud fklare & add a new domain name
- change the nmseservers on godaddy and point to cloudflare
- wait for sometime till your namesetvers are updated 
- DNS record: type A bbssk.in to -->> IP
-- enable felxible option in SSL certifiacte to work with https

# web socket
-  npm i socket.io-client to handle sockets



