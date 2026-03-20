# Weather Map

## Documentation

### Setup Instructions
1. **Clone the repository:**
   ```bash
   git clone https://github.com/knightfall111/Weather-Map.git
   cd Weather-Map
   ```

2. **Install Dependencies:**
   Make sure you have Node.js and npm installed, then run:
   ```bash
   npm install
   ```

### API Key Setup
1. Sign up for an API key from [OpenWeather](https://openweathermap.org/api).
2. Create a `.env` file in the root directory of the project and add your API key:
   ```bash
   API_KEY=your_api_key_here
   ```

### Deployment Guide to AWS
1. **Create an S3 Bucket:**  
   - Go to the AWS Management Console and create a new S3 bucket.
   - Upload the build folder contents there.

2. **Set Up CloudFront (Optional):**  
   - Configure CloudFront to serve your website on a custom domain.

3. **Deploy using Elastic Beanstalk (Optional):**  
   - Package your app as a ZIP file and deploy it to AWS Elastic Beanstalk for more scalable options.

### Feature Descriptions
- **Current Weather:** Display current weather data based on the user's location.
- **Weather Forecast:** Provide a 5-day weather forecast for the selected city.
- **Map Integration:** Show the geographic location of the weather data visually on the map.

### Contribution Guidelines
1. **Fork the repository:**  
   Click the `Fork` button in the top right corner of the GitHub page.

2. **Create a new branch:**  
   ```bash
   git checkout -b your-feature-branch
   ```

3. **Make your changes and commit:**  
   ```bash
   git commit -m "Add a new feature"
   ```

4. **Push to your forked repository:**  
   ```bash
   git push origin your-feature-branch
   ```

5. **Submit a pull request:**  
   Go to the original repository on GitHub and submit a pull request.

---

For more detailed instructions or any issues, feel free to reach out via the GitHub Issues page.