# ============================================================
# DevOps Lecture 08 - CI/CD Assignment
# Student Name : Sehrish Amin
# Roll Number : SE-241102
# This image is built and pushed automatically by GitHub Actions
# ============================================================
FROM node:18-alpine
LABEL maintainer="Sehrish Amin" \
student.name="Sehrish Amin" \

DevOps Lecture 08 | Complete Assignment Guide GitHub Actions • Docker • Docker Hub

Follow the steps in order • take screenshots as you go Page 11 of 26
student.roll_number="SE-241102"
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY app.js ./
EXPOSE 3000
CMD ["node", "app.js"]