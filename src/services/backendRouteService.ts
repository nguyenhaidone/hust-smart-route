interface LatLng {
  latitude: number;
  longitude: number;
}

interface BackendRouteRequest {
  origin: LatLng;
  waypoints: LatLng[];
}

interface BackendRouteResponse {
  route?: LatLng[];
  polyline?: string;
  distance: number;
  duration: number;
  status: string;
}

class BackendRouteService {
  private baseUrl = 'https://your-backend.com/api';
  private useMockData = true; // Set false khi có backend thật

  /**
   * Lấy đường đi từ Backend (hoặc mock data)
   */
  async getOptimizedRoute(
    origin: LatLng,
    waypoints: LatLng[]
  ): Promise<LatLng[]> {
    try {
      // MOCK DATA - Fake backend response
      if (this.useMockData) {
        console.log('🎭 Sử dụng MOCK DATA (giả lập backend)');
        return await this.getMockRouteData(origin, waypoints);
      }

      // Real API call
      console.log('🔍 Calling Backend API for route...');
      const response = await fetch(`${this.baseUrl}/route`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          origin,
          waypoints,
        } as BackendRouteRequest),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data: BackendRouteResponse = await response.json();

      if (data.route && data.route.length > 0) {
        console.log(`✅ Đã tải ${data.route.length} điểm từ Backend`);
        return data.route;
      }

      if (data.polyline) {
        const decoded = this.decodePolyline(data.polyline);
        console.log(`✅ Đã decode ${decoded.length} điểm từ polyline`);
        return decoded;
      }

      throw new Error('Backend không trả về route data');

    } catch (error: any) {
      console.error('❌ Backend API error:', error.message);
      throw error;
    }
  }

  /**
   * MOCK DATA - Giả lập response từ backend
   * Tạo đường đi giả với các điểm chi tiết hơn interpolation
   */
  private async getMockRouteData(
    origin: LatLng,
    waypoints: LatLng[]
  ): Promise<LatLng[]> {
    // Giả lập delay API
    await this.simulateDelay(1000);

    const allPoints = [origin, ...waypoints];
    const mockRoute: LatLng[] = [];

    // Tạo đường đi mock với nhiều điểm trung gian
    for (let i = 0; i < allPoints.length - 1; i++) {
      const start = allPoints[i];
      const end = allPoints[i + 1];

      // Thêm điểm bắt đầu
      mockRoute.push(start);

      // Tính số điểm trung gian dựa trên khoảng cách
      const distance = this.calculateDistance(start, end);
      const numPoints = Math.max(20, Math.floor(distance * 30)); // Nhiều điểm hơn

      // Tạo đường đi với biến đổi để giống đường phố
      for (let j = 1; j <= numPoints; j++) {
        const ratio = j / (numPoints + 1);

        // Linear interpolation
        let lat = start.latitude + (end.latitude - start.latitude) * ratio;
        let lng = start.longitude + (end.longitude - start.longitude) * ratio;

        // Thêm biến đổi để giả lập đường phố (không đi thẳng)
        // Tạo đường zic-zac nhẹ
        const zigzag = Math.sin(ratio * Math.PI * 4) * 0.0005;
        const curve = Math.sin(ratio * Math.PI) * 0.001;

        lat += zigzag + curve;
        lng += zigzag * 0.7 + curve * 0.5;

        mockRoute.push({ latitude: lat, longitude: lng });
      }
    }

    // Thêm điểm cuối
    mockRoute.push(allPoints[allPoints.length - 1]);

    console.log(`✅ Mock data: Đã tạo ${mockRoute.length} điểm (giả lập đường phố)`);

    return mockRoute;
  }

  /**
   * Decode polyline format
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
   * Tính khoảng cách (km)
   */
  private calculateDistance(point1: LatLng, point2: LatLng): number {
    const R = 6371;
    const dLat = this.toRad(point2.latitude - point1.latitude);
    const dLon = this.toRad(point2.longitude - point1.longitude);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(point1.latitude)) *
      Math.cos(this.toRad(point2.latitude)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRad(value: number): number {
    return (value * Math.PI) / 180;
  }

  /**
   * Giả lập delay API
   */
  private simulateDelay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Enable/Disable mock data
   */
  setUseMockData(useMock: boolean) {
    this.useMockData = useMock;
    console.log(`🎭 Mock data ${useMock ? 'ENABLED' : 'DISABLED'}`);
  }

  /**
   * Update base URL khi có backend thật
   */
  setBaseUrl(url: string) {
    this.baseUrl = url;
    console.log(`🔗 Backend URL updated: ${url}`);
  }
}

export default new BackendRouteService();
