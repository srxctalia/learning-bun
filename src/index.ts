import { Hono } from 'hono'
import { HTTPException } from 'hono/http-exception';

class MyException extends Error {

}

const app = new Hono()

app.onError(async(err, c) => {
  if(err instanceof HTTPException){
    return err.getResponse();
  }

  if(err instanceof MyException){
    c.status(401);
    return c.json({
      error: 'Ups'
    })
  }

  return c.text("Ups");
})

app.get('/', (c) => {
    return c.text('Hello World');
})

app.get('/hello', async(c) => {
  const { name } = c.req.query();

  if(!name){
    throw new HTTPException(400, {
      res: new Response(
        JSON.stringify({error: 'Name param must not empty'}),
        {
          status: 400,
          headers: {
            "Content-Type": "application/json",
            "x-author": "Ludfi Azimada"
          }
        }
      )
    });
  }

  return c.text(`Hello ${name}!`)
})

app.get('/hello/:name', async (c) => {
  const name = c.req.param('name');
  
  return c.text(`Hello ${name}`);
})

app.get('/products/:id{[0-9]+}', async (c) => {
  const { id } = c.req.param();

  return c.text(`product ${id}`);
})

const book = new Hono({strict: false}).basePath('api');

book.get('/book', (c) => {
  return c.text('Book')
})

book.get('/book/a', (c) => {
  return c.text('Book A')
})

book.get('/book/:id', (c) => {
  return c.text('Book')
})

app.route('/', book);

app.get('/context', (c) => {
  c.status(200)
  c.header('Content-Type', 'application/json');
  return c.body(JSON.stringify({
    firstName: 'Ludfi',
    lastName: 'Azimada'
  }))
})

app.get('/context2', (c) => {
  return c.json({
    firstName: 'Ludfi',
    lastName: 'Azimada'
  })
})

app.post('users', async(c) => {
  const json = await c.req.json()
  return c.json({
    hello: `Hello ${json.name}`
  })
})

app.get('/response/text', (c) => {
  return c.text("Hello Hono");
});

app.get('/response/json', (c) => {
  c.header('x-author', 'Ludfi Azimada')
  return c.json({data: "Hello Hono"});
});

app.get('/response/html', (c) => {
  return c.html("<html><body><h1>Hello Hono</h1></body></html>");
});

export default app
