import axios from "axios";
import { Produto } from "../model/Produto";


const apiBase = axios.create({
    baseURL:"https://tdsph-93af4-default-rtdb.firebaseio.com/"
});

// export interface SalvarCallBack {
//     (sucesso: boolean, mensagem : string) : void
// }


export const produtoFetcherSalvar = async ( produto : Produto) => {
    try{
        const req = apiBase.post("/produtos.json", produto)
        return await req
    }catch(e){
        return {message: e}
    }

}

export const produtoFetcherLer = async () =>{
    try{
        
        const res = await apiBase.get("/produtos.json")

        const listaProdutos = [];
        for (const chave in res.data){
            
            const objProduto : Produto = res.data[chave as keyof Produto]
            objProduto.id = chave;
            listaProdutos.push( objProduto );
        }
        return listaProdutos

    }catch(e){
        return {message: e}
    }

}
