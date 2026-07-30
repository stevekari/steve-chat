FROM maven:3.9.8-openjdk-17 AS build
WORKDIR /app

COPY pom.xml ./
RUN mvn dependency:go-offline
COPY src ./src

RUN mvn clean -DskipTests package




FROM openjdk:17-jdk-slim

#Set the working directory
WORKDIR /app
#Copy the built JAR file from the build stage
COPY --from=build /app/target/*.jar steve-chat-0.0.1.jar

#Expose port 808
EXPOSE 8080
#Specify the command to run the applicstion
ENTRYPOINT ["java", "-jar", "app.jar", "/app/steve-chat-0.0.1.jar"]