const mqtt = require('mqtt');

// Konfigurasi MQTT
const brokerUrl = 'mqtt://localhost'; // Ganti dengan URL broker MQTT yang sesuai
const client = mqtt.connect(brokerUrl);

// Daftar topik sensor sesuai database
const sensors = [
  { topic: "sensor/suhu_udara", min: 20, max: 35 },           // Suhu Udara (°C)
  { topic: "sensor/kelembaban_udara", min: 60, max: 95 },     // Kelembaban Udara (%)
  { topic: "sensor/gas", min: 100, max: 500 },                // Gas (ppm)
  { topic: "sensor/O2", min: 18, max: 22 },                   // O2 (%)
  { topic: "sensor/soil_moisture", min: 40, max: 80 },        // Kelembaban Tanah (%)
  { topic: "sensor/soil_ph", min: 5.5, max: 7.5 },            // pH Tanah
  { topic: "sensor/soil_temperature", min: 22, max: 30 },     // Suhu Tanah (°C)
  { topic: "sensor/soil_conductivity", min: 200, max: 800 }   // Kondusivitas Tanah (µS/cm)
];

// Generate random value between min and max
function randomValue(min, max) {
  return (Math.random() * (max - min) + min).toFixed(2);
}

// Publish sensor data
function publishSensorData() {
  sensors.forEach(sensor => {
    const value = randomValue(sensor.min, sensor.max);

    client.publish(sensor.topic, value.toString(), (err) => {
      if (err) {
        console.error(`❌ Gagal publish ke ${sensor.topic}:`, err);
      } else {
        console.log(`📤 Data dikirim: ${sensor.topic} -> ${value}`);
      }
    });
  });
}

// Koneksi ke broker MQTT
client.on('connect', () => {
  console.log('✅ Terhubung ke broker MQTT');
  console.log('📡 Mulai mengirim data sensor simulasi setiap 2 detik...');

  // Kirim data pertama kali
  publishSensorData();

  // Kirim data setiap 2 detik
  setInterval(publishSensorData, 2000);
});

// Tangani error MQTT
client.on('error', (err) => {
  console.error('❌ MQTT Error:', err);
});
