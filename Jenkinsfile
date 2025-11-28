pipeline {
  agent any
  environment {
    DOCKER_CREDS = 'dockerhub-afreen0510'
    REPO = 'afreen0510/login-frontend'
  }
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Install & Build') {
      steps {
        sh 'npm install'
        sh 'npm run build'
      }
    }

    stage('Build Docker image') {
      steps {
        script {
          dockerImage = docker.build("${REPO}:${env.BUILD_NUMBER}")
        }
      }
    }

    stage('Push to Docker Hub') {
      steps {
        withCredentials([usernamePassword(credentialsId: "${DOCKER_CREDS}",
                  usernameVariable: 'DOCKER_USER',
                  passwordVariable: 'DOCKER_PASS')]) {
          sh '''
          echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
          docker push afreen0510/login-frontend:${BUILD_NUMBER}
          docker tag afreen0510/login-frontend:${BUILD_NUMBER} afreen0510/login-frontend:latest
          docker push afreen0510/login-frontend:latest
          '''
        }
      }
    }
  }
  post {
    always { cleanWs() }
  }
}

