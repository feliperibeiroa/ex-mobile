import { useState } from "react"
import { Produto } from "../model/Produto"
import { produtoServicoLer, produtoServicoSalvar } from "../service/produtoService"


interface produtoControlHook {
    salvar : ()=>{}
    produto : Produto
    setProduto : (produto:Produto) => void
    resgatar : () => Promise<Produto[]>
}



const useProdutoControl = () => { 
    const [Produto, setProduto] = useState<Produto>({
        id : 0,
        nome : "",
        preco : 0,
        setor : ""
    });


    const [lista, setLista] = useState<Produto[]>([]);
    const [mensagem, setMensagem] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    // const SalvarCallBack : SalvarCallBack =
    // (sucesso : boolean, msg : string) =>{
    //     if(sucesso){
    //         setMensagem("Produto Salvo com sucesso")
    //     }else{
    //         setMensagem("Erro ao salvar produto : " + msg)
    //     }
    // }

    const salvar = async  () => {
        try{
            setLoading(true);
            setLista( ( listaAntiga : Produto[] ) => {  
                return [ ...listaAntiga, Produto];
            });
            await produtoServicoSalvar(Produto)
            console.log("Produto salvo");
            setMensagem("Produto salvo com sucesso!")
        }catch(e){
            console.log(e)
            alert("Erro ao enviar")
            setMensagem("Erro ao enviar produto")
            setLoading(false)
        }finally{
            setLoading(false)
            setProduto({
                id : 0,
                nome : "",
                preco : 0,
                setor : ""
            })
        }
        
    }

    const ler = async ()=>{
        console.log("ler acionado")
        
        const res = await produtoServicoLer()
        if(res.sucesso)   {
            setLista(res.data as Produto[])
            
        }else{
            setMensagem(res.data as string)
            
        }
    }

    return { loading, salvar, Produto, 
        setProduto, mensagem, ler, lista };
}

export {useProdutoControl};