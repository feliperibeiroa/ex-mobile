import React from "react";
import { FlatList, View, Text } from "react-native";
import { Produto } from "../../model/Produto";
import { ProdutoItem } from "../ProdutoItem/ProdutoItem";

interface ProdutoListaProps {
    data: Produto[];
}

export const ProdutoLista = ({ data }: ProdutoListaProps) => {
    return (
        <FlatList
            data={data}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => <ProdutoItem produto={item} />}
            ListEmptyComponent={
                <View style={{ padding: 20 }}>
                    <Text style={{ textAlign: "center", color: "#888" }}>Nenhum produto cadastrado.</Text>
                </View>
            }
        />
    );
};