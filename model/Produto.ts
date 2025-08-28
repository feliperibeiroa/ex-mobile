
import yup, {number, object, string} from 'yup';



const produtoSchema : yup.ObjectSchema<any,any> = object({
    id : number().required("Insira um id valido"),
    nome : string().required("Insira um nome"),
    preco : number().required("Insira um preço"),
    setor : string().required("Insira um setor")
})

type Produto = yup.InferType<typeof produtoSchema>;

export {Produto, produtoSchema}