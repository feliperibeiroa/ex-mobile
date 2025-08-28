import { Text, View } from "react-native";
import { Produto } from "../../model/Produto";


export const ProdutoItem = ({ produto }: { produto: Produto }) => {
    return (
        <View style={{ padding: 10, borderRadius: 20, backgroundColor: "#aaffff" }}>
            <Text>id: {produto.id}</Text>
            <Text>nome: {produto.nome}</Text>
            <Text>preço: {produto.preco}</Text>
            <Text>setor: {produto.setor}</Text>
        </View>
    );
}