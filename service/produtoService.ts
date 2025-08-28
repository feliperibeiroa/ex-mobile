import { produtoFetcherLer, produtoFetcherSalvar } from "../fetcher/produtoFetcher";
import { Produto, produtoSchema } from "../model/Produto";



export const produtoServicoSalvar = async (produto: Produto): Promise<{ sucesso: boolean; mensagem: string }> => {
    try {
        await produtoSchema.validate(produto);
        const res = await produtoFetcherSalvar(produto);
        if (!res) {
            throw new Error("Erro ao salvar o produto")
        } 
        return { sucesso: true, mensagem: "Produto salvo com sucesso!" };
    } catch (e: any) {
        return { sucesso: false, mensagem: e.message };
    }
}

export const produtoServicoLer = async () =>{
    try{
        const res = await produtoFetcherLer()
        return {data:res , sucesso:true}
    }catch(e){
        return {data : e , sucesso:false}
    }
}