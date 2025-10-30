// QUAN TRỌNG: Thay YOUR_GOOGLE_API_KEY bằng API key thực của bạn
const GOOGLE_DIRECTIONS_API_KEY = 'AIzaSyBYDWI4bqqZdAHuZFPOr2BwAKkjZ1sbFN8';

interface LatLng {
  latitude: number;
  longitude: number;
}

interface DirectionsResponse {
  routes: Array<{
    overview_polyline: {
      points: string;
    };
    legs: Array<{
      distance: {
        text: string;
        value: number;
      };
      duration: {
        text: string;
        value: number;
      };
    }>;
  }>;
  status: string;
  error_message?: string;
}

class GoogleDirectionsService {
  /**
   * Lấy đường đi thực tế từ Google Directions API
   * LƯU Ý: Google Directions API không cho phép gọi trực tiếp từ mobile app
   * Giải pháp: Cần backend proxy hoặc dùng fallback với interpolation
   */
  async getDirections(
    origin: LatLng,
    destination: LatLng,
    waypoints: LatLng[] = []
  ): Promise<LatLng[]> {
    try {
      // Kiểm tra API key
      // @ts-ignore
      if (GOOGLE_DIRECTIONS_API_KEY === 'YOUR_GOOGLE_API_KEY') {
        console.warn('⚠️ Google Directions API key chưa được cấu hình!');
        console.warn('Sử dụng interpolation để tạo đường đi mượt mà hơn');
        return this.createInterpolatedRoute(origin, destination, waypoints);
      }

      // Thử gọi API (có thể bị CORS)
      const coordinates = await this.fetchFromGoogleAPI(origin, destination, waypoints);

      if (coordinates && coordinates.length > 0) {
        return coordinates;
      }

      // Fallback: Tạo đường đi với interpolation
      return this.createInterpolatedRoute(origin, destination, waypoints);

    } catch (error) {
      console.error('❌ Error fetching directions:', error);
      console.log('📍 Sử dụng interpolated route (fallback)');
      return this.createInterpolatedRoute(origin, destination, waypoints);
    }
  }

  /**
   * Gọi Google Directions API
   * CHÚ Ý: Thường sẽ bị CORS khi gọi từ mobile app
   */
  private async fetchFromGoogleAPI(
    origin: LatLng,
    destination: LatLng,
    waypoints: LatLng[]
  ): Promise<LatLng[] | null> {
    try {
      const baseUrl = 'https://maps.googleapis.com/maps/api/directions/json';

      const originStr = `${origin.latitude},${origin.longitude}`;
      const destinationStr = `${destination.latitude},${destination.longitude}`;

      let url = `${baseUrl}?origin=${originStr}&destination=${destinationStr}&key=${GOOGLE_DIRECTIONS_API_KEY}`;
      console.log("🚀 ~ fetchFromGoogleAPI ~ url: ", url);

      if (waypoints.length > 0) {
        const waypointsStr = waypoints
          .map(wp => `${wp.latitude},${wp.longitude}`)
          .join('|');
        url += `&waypoints=optimize:true|${waypointsStr}`;
      }

      console.log('🔍 Calling Google Directions API...');
      console.log('getDirections ~ url: ', url);

      const response = await fetch(url);
      const data: DirectionsResponse = await response.json();

      console.log('📦 API Status:', data.status);

      if (data.error_message) {
        console.error('❌ API Error:', data.error_message);
      }

      if (data.status !== 'OK') {
        console.error('❌ Google Directions API error:', data.status);

        if (data.status === 'REQUEST_DENIED') {
          console.error('💡 Lý do thường gặp:');
          console.error('   1. API key chưa enable Directions API');
          console.error('   2. Billing chưa được setup trong Google Cloud');
          console.error('   3. CORS policy (không thể gọi từ mobile app)');
          console.error('   ➡️  Cần tạo backend proxy hoặc dùng interpolation');
        }

        return null;
      }

      if (data.routes && data.routes.length > 0) {
        const encodedPolyline = data.routes[0].overview_polyline.points;
        const decodedCoordinates = this.decodePolyline(encodedPolyline);

        console.log(`✅ Đã tải ${decodedCoordinates.length} điểm từ Google Directions`);
        return decodedCoordinates;
      }

      return null;
    } catch (error) {
      console.error('❌ Fetch error:', error);
      return null;
    }
  }

  /**
   * Tạo đường đi với interpolation (mượt hơn đường thẳng)
   * Phương pháp: Thêm các điểm trung gian giữa mỗi cặp điểm
   */
  private createInterpolatedRoute(
    origin: LatLng,
    destination: LatLng,
    waypoints: LatLng[]
  ): LatLng[] {
    console.log('🎨 Tạo đường đi với interpolation (mượt mà hơn đường thẳng)');

    const allPoints = [origin, ...waypoints, destination];
    const interpolatedRoute: LatLng[] = [];

    // Thêm điểm đầu
    interpolatedRoute.push(allPoints[0]);

    // Interpolate giữa mỗi cặp điểm
    for (let i = 0; i < allPoints.length - 1; i++) {
      const start = allPoints[i];
      const end = allPoints[i + 1];

      // Số điểm trung gian tùy thuộc vào khoảng cách
      const distance = this.calculateDistance(start, end);
      const numIntermediatePoints = Math.max(5, Math.floor(distance * 10)); // Ít nhất 5 điểm

      // Tạo các điểm trung gian với biến đổi nhỏ (giả lập đường cong)
      for (let j = 1; j <= numIntermediatePoints; j++) {
        const ratio = j / (numIntermediatePoints + 1);

        // Linear interpolation cơ bản
        const lat = start.latitude + (end.latitude - start.latitude) * ratio;
        const lng = start.longitude + (end.longitude - start.longitude) * ratio;

        // Thêm biến đổi nhỏ để tạo đường cong tự nhiên hơn
        const offset = Math.sin(ratio * Math.PI) * 0.001; // Độ lệch nhỏ

        interpolatedRoute.push({
          latitude: lat + offset,
          longitude: lng + offset * 0.5,
        });
      }

      // Thêm điểm kết thúc của đoạn
      interpolatedRoute.push(end);
    }

    console.log(`✅ Đã tạo ${interpolatedRoute.length} điểm với interpolation`);
    return interpolatedRoute;
  }

  /**
   * Tạo đường thẳng đơn giản (không dùng nữa, thay bằng interpolation)
   */
  private createStraightLine(
    origin: LatLng,
    destination: LatLng,
    waypoints: LatLng[]
  ): LatLng[] {
    console.log('📍 Sử dụng đường thẳng đơn giản');
    return [origin, ...waypoints, destination];
  }

  /**
   * Decode Google Polyline format
   * https://developers.google.com/maps/documentation/utilities/polylinealgorithm
   */
  private decodePolyline(encoded: string): LatLng[] {
    const poly: LatLng[] = [];
    let index = 0;
    const len = encoded.length;
    let lat = 0;
    let lng = 0;

    while (index < len) {
      let b;
      let shift = 0;
      let result = 0;

      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);

      const dlat = (result & 1) !== 0 ? ~(result >> 1) : result >> 1;
      lat += dlat;

      shift = 0;
      result = 0;

      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);

      const dlng = (result & 1) !== 0 ? ~(result >> 1) : result >> 1;
      lng += dlng;

      poly.push({
        latitude: lat / 1e5,
        longitude: lng / 1e5,
      });
    }

    return poly;
  }

  /**
   * Tính khoảng cách giữa 2 điểm (Haversine formula) - km
   */
  calculateDistance(point1: LatLng, point2: LatLng): number {
    const R = 6371; // Bán kính trái đất (km)
    const dLat = this.toRad(point2.latitude - point1.latitude);
    const dLon = this.toRad(point2.longitude - point1.longitude);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(point1.latitude)) *
      Math.cos(this.toRad(point2.latitude)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    return distance;
  }

  private toRad(value: number): number {
    return (value * Math.PI) / 180;
  }
}

export default new GoogleDirectionsService();
