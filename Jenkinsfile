pipeline {
  agent {
    docker {
      image 'mcr.microsoft.com/playwright:v1.62.1-jammy'
      args '--user root'
    }
  }

  options {
    timestamps()
    ansiColor('xterm')
    timeout(time: 45, unit: 'MINUTES')
    buildDiscarder(logRotator(numToKeepStr: '20'))
  }

  parameters {
    choice(
      name: 'SUITE',
      choices: ['all', 'smoke', 'regression', 'api', 'e2e'],
      description: 'Which tagged suite to run'
    )
    choice(
      name: 'BROWSER',
      choices: ['chromium', 'firefox', 'webkit', 'all'],
      description: 'Playwright project / browser'
    )
  }

  environment {
    CI = 'true'
    BASE_URL = 'https://automationintesting.online'
    ADMIN_USER = 'admin'
    ADMIN_PASSWORD = 'password'
    PLAYWRIGHT_HTML_REPORT = 'reports/html'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install') {
      steps {
        sh 'node -v && npm -v'
        sh 'npm ci'
      }
    }

    stage('Lint') {
      steps {
        sh 'npm run lint'
      }
    }

    stage('Test') {
      steps {
        script {
          def grep = params.SUITE == 'all' ? '' : "--grep @${params.SUITE}"
          def project = params.BROWSER == 'all' ? '' : "--project=${params.BROWSER}"
          sh "npx playwright test ${project} ${grep}"
        }
      }
    }
  }

  post {
    always {
      junit allowEmptyResults: true, testResults: 'reports/junit/results.xml'

      publishHTML([
        reportDir: 'reports/html',
        reportFiles: 'index.html',
        reportName: 'Playwright HTML Report',
        keepAll: true,
        alwaysLinkToLastBuild: true,
        allowMissing: true
      ])

      archiveArtifacts artifacts: 'reports/**,test-results/**,allure-results/**', allowEmptyArchive: true

      sh 'npx allure generate allure-results --clean -o reports/allure || true'

      publishHTML([
        reportDir: 'reports/allure',
        reportFiles: 'index.html',
        reportName: 'Allure Report',
        keepAll: true,
        alwaysLinkToLastBuild: true,
        allowMissing: true
      ])
    }
  }
}
