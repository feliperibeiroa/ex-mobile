import { View, Text, TextInput, Button, Modal, ActivityIndicator, StyleSheet } from 'react-native';
import { useProdutoControl } from '../control/produtoControl';
import { useState } from 'react';
import { ProdutoLista } from '../components/ProdutoLista/ProdutoLista';

const ProdutoView = () => {
    const { loading, mensagem, salvar, Produto, setProduto, lista , ler } = useProdutoControl();

    const [showModal,setShowModal] = useState(false)
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Cadastro de Produto</Text>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Id:</Text>
                <TextInput
                    style={styles.input}
                    value={String(Produto.id)}
                    keyboardType="numeric"
                    onChangeText={(txt: string) => setProduto({
                        ...Produto,
                        id: Number(txt)
                    })}
                />
                <Text style={styles.label}>Nome:</Text>
                <TextInput
                    style={styles.input}
                    value={Produto.nome}
                    onChangeText={(txt: string) => setProduto({
                        ...Produto,
                        nome: txt
                    })}
                />
                <Text style={styles.label}>Preço:</Text>
                <TextInput
                    style={styles.input}
                    value={String(Produto.preco)}
                    keyboardType="numeric"
                    onChangeText={(txt: string) => setProduto({
                        ...Produto,
                        preco: Number(txt)
                    })}
                />
                <Text style={styles.label}>Setor:</Text>
                <TextInput
                    style={styles.input}
                    value={Produto.setor}
                    onChangeText={(txt: string) => setProduto({
                        ...Produto,
                        setor: txt
                    })}
                />
                <Button title="Salvar" onPress={salvar} />
                <Button title='Mostrar lista' onPress={() => {
                    setShowModal(prev => !prev)
                    ler()
                }} />
                {mensagem && <Text style={styles.error}>{mensagem}</Text>}
            </View>
            <Modal visible={loading} transparent={true}>
                <View style={styles.modal}>
                    <ActivityIndicator size="large" color="#007AFF" />
                </View>
            </Modal>
            <Modal visible={showModal}>
                <View style={styles.modal}>
                    <Text style={styles.title}>Lista de produtos</Text>
                    <ProdutoLista data={lista}/>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F5F5F5',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#007AFF',
    },
    inputGroup: {
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 8,
        elevation: 2,
    },
    label: {
        fontSize: 16,
        marginTop: 10,
        color: '#555',
    },
    input: {
        borderWidth: 1,
        borderColor: '#CCC',
        borderRadius: 4,
        padding: 8,
        marginTop: 4,
        marginBottom: 8,
        backgroundColor: '#FAFAFA',
    },
    error: {
        color: "#555",
        marginTop: 8,
        textAlign: 'center',
    },
    modal: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.2)',
    },
});

export { ProdutoView };