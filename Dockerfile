# Use a specific version of the Node.js image based on Alpine Linux
FROM node:21.5-alpine

ENV NEXT_PUBLIC_API_URL=https://portalhataldev.idf/api
ENV NEXT_PUBLIC_ADFS_URL=https://vm0099adfs.army.secret

# Set the working directory inside the container
WORKDIR /var/www/html

# Copy the current directory contents into the container at /var/www/html
COPY . .

# Move ADFS specific files to their respective locations in the application
RUN mv /var/www/html/ADFS/axios.js /var/www/html/app/lib && \
    mv /var/www/html/ADFS/useAuth.js /var/www/html/app/hooks && \
    mv /var/www/html/ADFS/page.js /var/www/html/app/


# Remove the ADFS directory as it is no longer needed after moving the files
RUN rm -rf /var/www/html/ADFS

# Remove the .next directory to ensure a fresh build
RUN rm -rf /var/www/html/.next

# Install project dependencies using npm ci, which provides a more stable and reproducible build
RUN npm ci

# Build the Next.js application
RUN npm run build

# Expose port 8080 for the application
EXPOSE 8080

# Set the command to start the Node.js application
CMD ["npm", "start"]
