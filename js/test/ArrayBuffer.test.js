import ArrayBufferConverter, { getBuffer } from '../ArrayBuffer.js';

describe('ArrayBufferConverter', () => {
  describe('Метод load', () => {
    test('Должен загружать ArrayBuffer', () => {
      const converter = new ArrayBufferConverter();
      const buffer = getBuffer();
      
      converter.load(buffer);
      
      expect(converter.buffer).toBe(buffer);
      expect(converter.buffer instanceof ArrayBuffer).toBe(true);
    });

    test('Должен заменять предыдущий буфер новым', () => {
      const converter = new ArrayBufferConverter();
      const buffer1 = getBuffer();
      const buffer2 = new ArrayBuffer(10);
      
      converter.load(buffer1);
      expect(converter.buffer).toBe(buffer1);
      
      converter.load(buffer2);
      expect(converter.buffer).toBe(buffer2);
    });
  });

  describe('Метод toString', () => {
    test('Должен преобразовывать ArrayBuffer в строку', () => {
      const converter = new ArrayBufferConverter();
      const buffer = getBuffer();
      
      converter.load(buffer);
      const result = converter.toString();
      
      const expectedString = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
      expect(result).toBe(expectedString);
    });

    test('Должен корректно работать с пустым ArrayBuffer', () => {
      const converter = new ArrayBufferConverter();
      const emptyBuffer = new ArrayBuffer(0);
      
      converter.load(emptyBuffer);
      const result = converter.toString();
      
      expect(result).toBe('');
    });

    test('Должен корректно работать с произвольными данными', () => {
      const converter = new ArrayBufferConverter();
      const testString = 'Hello World! Привет мир!';
      const buffer = new ArrayBuffer(testString.length * 2);
      const bufferView = new Uint16Array(buffer);
      
      for (let i = 0; i < testString.length; i++) {
        bufferView[i] = testString.charCodeAt(i);
      }
      
      converter.load(buffer);
      const result = converter.toString();
      
      expect(result).toBe(testString);
    });

    test('Должен выбрасывать ошибку если буфер не загружен', () => {
      const converter = new ArrayBufferConverter();
      
      expect(() => converter.toString()).toThrow('Буфер не загружен');
    });

    test('Должен работать после повторной загрузки буфера', () => {
      const converter = new ArrayBufferConverter();
      
      const buffer1 = getBuffer();
      converter.load(buffer1);
      const result1 = converter.toString();
      expect(result1).toBe('{"data":{"user":{"id":1,"name":"Hitman","level":10}}}');
      
      const testString = 'New data';
      const buffer2 = new ArrayBuffer(testString.length * 2);
      const bufferView = new Uint16Array(buffer2);
      for (let i = 0; i < testString.length; i++) {
        bufferView[i] = testString.charCodeAt(i);
      }
      
      converter.load(buffer2);
      const result2 = converter.toString();
      expect(result2).toBe('New data');
    });
  });

  describe('Функция getBuffer', () => {
    test('Должен возвращать корректный ArrayBuffer', () => {
      const buffer = getBuffer();
      
      expect(buffer).toBeInstanceOf(ArrayBuffer);
      expect(buffer.byteLength).toBe(106); 
      
      const converter = new ArrayBufferConverter();
      converter.load(buffer);
      const result = converter.toString();
      
      const expectedString = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
      expect(result).toBe(expectedString);
    });

    test('Должен содержать корректные данные', () => {
      const buffer = getBuffer();
      const bufferView = new Uint16Array(buffer);
      
      expect(bufferView[0]).toBe('{'.charCodeAt(0));
      expect(bufferView[1]).toBe('"'.charCodeAt(0));
      expect(bufferView[2]).toBe('d'.charCodeAt(0));
    });
  });
});