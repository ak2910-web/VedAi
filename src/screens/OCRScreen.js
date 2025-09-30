// OCRScreen.js
import React, { useState } from 'react';
import { Button, Image, View, Text } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import axios from 'axios';

const OCRScreen = () => {
  const [image, setImage] = useState(null);
  const [ocrResult, setOcrResult] = useState('');

  const pickImage = () => {
    launchImageLibrary({ mediaType: 'photo', includeBase64: true }, (response) => {
      if (response.assets && response.assets.length > 0) {
        const img = response.assets[0];
        setImage(img.uri);
        uploadImage(img.base64);
      }
    });
  };

  const uploadImage = async (base64Img) => {
    try {
      const response = await axios.post('http://<your_flask_ip>:5000/ocr', {
        image_base64: `data:image/jpeg;base64,${base64Img}`,
      });
      setOcrResult(response.data.text);
    } catch (error) {
      setOcrResult('Error: ' + error.message);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Button title="Pick Image" onPress={pickImage} />
      {image && <Image source={{ uri: image }} style={{ width: 200, height: 200, marginTop: 10 }} />}
      <Text style={{ marginTop: 20 }}>OCR Result:</Text>
      <Text>{ocrResult}</Text>
    </View>
  );
};

export default OCRScreen;
