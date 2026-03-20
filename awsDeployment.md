# Deploying the Weather Application to AWS

## Deployment Options

1. **Option 1: Using Amazon S3 for Static Hosting**
   - Create an S3 bucket with a unique name (e.g., `weather-map-bucket`).
   - Upload your front-end assets (HTML, CSS, JS) to the S3 bucket.
   - Enable static website hosting in the bucket properties.
   - Set the index document (e.g., `index.html`).
   - Configure bucket policy to allow public access to the files.
   - Access your application at `http://<bucket-name>.s3-website-<region>.amazonaws.com`.

2. **Option 2: Using Amazon CloudFront**
   - Create a CloudFront distribution.
   - Set the origin to your S3 bucket created earlier.
   - Configure caching behaviors and SSL if needed.
   - CloudFront will provide a URL to access your application with lower latency and better performance.

3. **Option 3: Using Amazon EC2**
   - Launch an EC2 instance with your desired operating system (Ubuntu, Amazon Linux, etc.).
   - SSH into your EC2 instance using the key pair you selected during setup.
   - Install a web server (e.g., Apache, Nginx) on the EC2 instance.
   - Upload your application files using SCP, SFTP, or Git.
   - Configure the web server to serve your application.
   - Update the security group of your EC2 instance to allow HTTP traffic.
   - Access your application using the public DNS or IP of your EC2 instance.

## Conclusion
Choose the deployment method that best fits your needs. S3 is ideal for static websites, CloudFront optimizes content delivery, and EC2 offers more flexibility for dynamic applications.  
