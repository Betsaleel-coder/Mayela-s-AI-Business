import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import { generateDocumentPDF } from '../../services/pdfGenerator';

type Message = {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  isDraft?: boolean;
};

export default function AssistantChat() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      type: 'assistant', 
      content: 'Bonjour ! Je suis Mayela. Je peux t\'aider à rédiger des contrats, des propositions ou des cahiers des charges. Que souhaites-tu préparer ?' 
    }
  ]);
  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);

  const handleExport = async (content: string) => {
    try {
      await generateDocumentPDF('CONTRAT DE PRESTATION', content, 'contract');
    } catch (e) {
      Alert.alert('Erreur', 'Impossible de générer le PDF.');
    }
  };

  const sendMessage = () => {
    if (!inputText.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), type: 'user', content: inputText };
    setMessages(prev => [...prev, userMsg]);
    
    const text = inputText.toLowerCase();
    setInputText('');

    setTimeout(() => {
      let response: Message;
      if (text.includes('contrat')) {
        response = {
          id: Date.now().toString(),
          type: 'assistant',
          content: 'Voici un brouillon de contrat basé sur nos échanges :\n\nCONTRAT DE SERVICES\nEntre : [Entrepreneur]\nEt : [Client]\n\nObjet : Prestation de conseil numérique...\n\nSouhaites-tu l\'exporter en PDF ?',
          isDraft: true
        };
      } else {
        response = {
          id: Date.now().toString(),
          type: 'assistant',
          content: 'Entendu. Pourrais-tu me donner plus de détails sur l\'objet du document ?'
        };
      }
      setMessages(prev => [...prev, response]);
    }, 800);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <MaterialIcons name="arrow-back" size={24} color="#004a3b" />
          </TouchableOpacity>
          <View style={styles.headerTitleArea}>
            <Text style={styles.headerTitle}>Assistant Mayela</Text>
            <View style={styles.onlineStatus}>
              <View style={styles.dot} />
              <Text style={styles.onlineText}>Intelligence Active</Text>
            </View>
          </View>
        </View>

        <ScrollView 
          ref={scrollViewRef}
          style={styles.chatArea}
          contentContainerStyle={styles.chatContent}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.map(msg => (
            <View key={msg.id} style={[
              styles.msgWrapper,
              msg.type === 'user' ? styles.userMsgWrapper : styles.assistantMsgWrapper
            ]}>
              <View style={[
                styles.bubble,
                msg.type === 'user' ? styles.userBubble : styles.assistantBubble
              ]}>
                <Text style={[
                  styles.msgText,
                  msg.type === 'user' ? styles.userMsgText : styles.assistantMsgText
                ]}>
                  {msg.content}
                </Text>
              </View>
              {msg.isDraft && (
                <TouchableOpacity style={styles.exportBtn} onPress={() => handleExport(msg.content)}>
                  <MaterialIcons name="picture-as-pdf" size={16} color="#ffffff" />
                  <Text style={styles.exportText}>Générer le document PDF</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </ScrollView>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <BlurView intensity={30} tint="light" style={styles.inputBlur}>
            <TextInput
              style={styles.input}
              placeholder="Décris ton besoin..."
              value={inputText}
              onChangeText={setInputText}
              multiline
              placeholderTextColor="#707975"
            />
            <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
              <MaterialIcons name="send" size={24} color="#ffffff" />
            </TouchableOpacity>
          </BlurView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7faf8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#eef2f0',
  },
  backBtn: {
    padding: 8,
  },
  headerTitleArea: {
    marginLeft: 12,
  },
  headerTitle: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 18,
    color: '#004a3b',
  },
  onlineStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4CAF50',
    marginRight: 6,
  },
  onlineText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 10,
    color: '#707975',
    textTransform: 'uppercase',
  },
  chatArea: {
    flex: 1,
  },
  chatContent: {
    padding: 20,
    gap: 16,
  },
  msgWrapper: {
    maxWidth: '85%',
    marginBottom: 8,
  },
  assistantMsgWrapper: {
    alignSelf: 'flex-start',
  },
  userMsgWrapper: {
    alignSelf: 'flex-end',
  },
  bubble: {
    padding: 16,
    borderRadius: 24,
  },
  assistantBubble: {
    backgroundColor: '#ffffff',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#eef2f0',
  },
  userBubble: {
    backgroundColor: '#004a3b',
    borderBottomRightRadius: 4,
  },
  msgText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    lineHeight: 22,
  },
  assistantMsgText: {
    color: '#181c1b',
  },
  userMsgText: {
    color: '#ffffff',
  },
  exportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fcaa33',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 10,
    gap: 8,
    alignSelf: 'flex-start',
  },
  exportText: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 12,
    color: '#ffffff',
  },
  inputContainer: {
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
  },
  inputBlur: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 8,
    paddingLeft: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
  },
  input: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: '#181c1b',
    maxHeight: 100,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#004a3b',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
});
