## TS2322

hemos asignado un number a una variable de tipo string, por eso da error
viene del fichero tipos.ts donde hemos creado un tipo ( Card) donde el valor del titulo debe ser una string

## TS2551

nos hemos equivocado escribiendo la propiedad de Card title, nos avisa de que esta mal escrito y como deberia ser

## TS2531

El objeto puede devolver null. si en la página no hay ningún h1, querySelector devuelve null, y el compilador no puede ver el HTML, así que se pone en lo peor.

Vite sirve el .ts con los tipos quitados para que el navegado lo pueda leer bien. Vite traduce el ts cada vez que el navegador lo pide

tsc es el compilador, que lo que hace es convertir el ts en js ( quitando los tipos ). Lo hace por cada archivo ts que sea necesario.

esbuild lo empaqueta todo en un mismo archivo tambien trasnformandolo en js
