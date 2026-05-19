pipeline {
    agent any

    environment {
        DOCKER_IMAGE_BACKEND = 'team-mgmt-backend'
        DOCKER_IMAGE_FRONTEND = 'team-mgmt-frontend'
        DOCKER_TAG = "${env.BUILD_NUMBER}"
    }

    options {
        timeout(time: 15, unit: 'MINUTES')
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout') {
            steps {
                echo '--- Checking out source code ---'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            parallel {
                stage('Backend Deps') {
                    steps {
                        echo '--- Installing backend packages ---'
                        dir('backend') {
                            bat 'npm install --no-audit --no-fund'
                        }
                    }
                }
                stage('Frontend Deps') {
                    steps {
                        echo '--- Installing frontend packages ---'
                        dir('frontend') {
                            bat 'npm install --no-audit --no-fund'
                        }
                    }
                }
            }
        }

        stage('Build') {
            steps {
                echo '--- Building production bundle ---'
                dir('frontend') {
                    // Use npx to ensure vite is found from local node_modules
                    bat 'npx vite build'
                }
            }
        }

        stage('Test') {
            parallel {
                stage('Backend Tests') {
                    steps {
                        echo '--- Running backend tests ---'
                        dir('backend') {
                            bat 'npm test'
                        }
                    }
                }
            }
        }

        stage('Docker Build') {
            steps {
                echo '--- Building Docker images ---'
                bat "docker build -t %DOCKER_IMAGE_BACKEND%:%DOCKER_TAG% ./backend"
                bat "docker build -t %DOCKER_IMAGE_FRONTEND%:%DOCKER_TAG% ./frontend"
                bat "docker tag %DOCKER_IMAGE_BACKEND%:%DOCKER_TAG% %DOCKER_IMAGE_BACKEND%:latest"
                bat "docker tag %DOCKER_IMAGE_FRONTEND%:%DOCKER_TAG% %DOCKER_IMAGE_FRONTEND%:latest"
            }
        }

        stage('Deploy') {
            steps {
                echo '--- Running containers ---'
                // Stop existing containers if running
                bat 'docker-compose down || echo "No containers to stop"'
                bat 'docker-compose up -d'
                echo '--- Deployment complete! ---'
                echo "Backend: http://localhost:5000"
                echo "Frontend: http://localhost:3000"
            }
        }
    }

    post {
        always {
            cleanWs()
        }
        success {
            echo 'Pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check the logs above.'
        }
    }
}
