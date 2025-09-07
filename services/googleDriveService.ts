// Google Drive API Service
// Note: This requires OAuth2 setup with Google Cloud Console

interface DriveConfig {
  clientId: string;
  apiKey: string;
  folderId?: string; // Optional specific folder ID
}

export class GoogleDriveService {
  private static instance: GoogleDriveService;
  private accessToken: string | null = null;
  private config: DriveConfig | null = null;

  // Initialize Google API
  static async initialize() {
    const config: DriveConfig = {
      clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '',
      apiKey: import.meta.env.VITE_GOOGLE_API_KEY || '',
      folderId: import.meta.env.VITE_GOOGLE_DRIVE_FOLDER_ID || ''
    };

    if (!config.clientId || !config.apiKey) {
      console.warn('Google Drive API not configured. Using local download fallback.');
      return null;
    }

    if (!this.instance) {
      this.instance = new GoogleDriveService();
      this.instance.config = config;
    }

    return this.instance;
  }

  // OAuth2 Authentication
  async authenticate(): Promise<boolean> {
    try {
      // This would use Google's OAuth2 library
      // For now, return false to use fallback
      return false;
    } catch (error) {
      console.error('Google Drive authentication failed:', error);
      return false;
    }
  }

  // Upload file to Google Drive
  async uploadFile(fileName: string, content: string, mimeType: string = 'text/html'): Promise<boolean> {
    if (!this.accessToken) {
      const authenticated = await this.authenticate();
      if (!authenticated) {
        return false;
      }
    }

    try {
      const metadata = {
        name: fileName,
        mimeType: mimeType,
        parents: this.config?.folderId ? [this.config.folderId] : []
      };

      const formData = new FormData();
      formData.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
      formData.append('file', new Blob([content], { type: mimeType }));

      const response = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`
        },
        body: formData
      });

      return response.ok;
    } catch (error) {
      console.error('Failed to upload to Google Drive:', error);
      return false;
    }
  }

  // Simple integration guide for users
  static getSetupInstructions(): string {
    return `
Google Drive 직접 저장 설정 방법:

1. Google Cloud Console에서 프로젝트 생성
2. Google Drive API 활성화
3. OAuth 2.0 클라이언트 ID 생성
4. 환경 변수 설정:
   - VITE_GOOGLE_CLIENT_ID: OAuth 클라이언트 ID
   - VITE_GOOGLE_API_KEY: API 키
   - VITE_GOOGLE_DRIVE_FOLDER_ID: (선택) 저장할 폴더 ID

현재는 로컬 다운로드로 작동하며, 다운로드된 파일을 
Google Drive에 수동으로 업로드할 수 있습니다.
    `;
  }
}