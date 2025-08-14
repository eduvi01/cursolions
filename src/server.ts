import express, {Request, response, Response} from 'express' 
import { truncate } from 'fs';
import validationBr from "validation-br"

const app = express();
const port: number = 3000;

app.use(express.json());
	


interface IUser{ 
    id:number;
    nome:string;
    email:string,
    isactive:boolean,
}
const user: IUser [] = [
  {
    id:1,
    nome:'Edu',
    email:'edu.mdgjovem@gmail.com',
    isactive:true,
},
{
    id:2,
    nome:'pedro',
    email:'pedro@getMaxListeners.com',
    isactive: false,
}
]

app.listen(port, () => {
    console.log("Api iniciada na porta: " + port);
});

app.use(express.json())

app.get('/valida-cpf/:cpf', (req:Request<{cpf:string}>, res: Response) =>{
    if(validationBr.isCPF(req.params.cpf)) {
        return res.send('CPF válido')
    } else{
        return res.send('CPF inválido')
    }


});

app.get(`/users/`, (req:Request,res: Response) =>{
return res.send(user)
}
)

app.get(`/users/:id`,(req:Request<{id:number}>, res: Response) =>{

    const users = user.find((Element)=> {
        return Element.id === req.params.id
    })
    return res.json(user)
})
app.post(`/users`,(req:Request<{id:number}>, res:Response) =>{

})
app.delete(`/users/:id`,(req:Request<{id:number}>, res: Response) =>{
    user.push(req.body)
    return res.send(user)

})
app.put(`/users/:id`,(req:Request<{id:number}>, res: Response) =>{

    const users = user.find((Element) => {
        return Element.id === req.params.id
    })
})