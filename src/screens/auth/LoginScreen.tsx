import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Formik } from 'formik';
import { FormInput, FormButton } from '../../components/forms';
import { loginValidationSchema } from '../../utils/validation';
import { LoginFormValues } from '../../types';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

const initialValues: LoginFormValues = {
  email: '',
  password: '',
  username: '',
};

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (values: LoginFormValues) => {
    try {
      setIsLoading(true);
      
      // Simulate API call
      await new Promise<void>(resolve => setTimeout(resolve, 2000));
      
      // Mock successful login
      Alert.alert(
        'Success',
        `Welcome back, ${values.username}!`,
        [
          {
            text: 'OK',
            onPress: () => {
              console.log('Login values:', values);
              onLoginSuccess();
            }
          }
        ]
      );
    } catch (error) {
      Alert.alert(
        'Error',
        'Login failed. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>
            Sign in to your account to continue
          </Text>
        </View>

        <Formik
          initialValues={initialValues}
          validationSchema={loginValidationSchema}
          onSubmit={handleLogin}
        >
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
            isValid,
            dirty,
          }) => (
            <View style={styles.form}>
              <FormInput
                label="Username"
                placeholder="Enter your username"
                value={values.username}
                onChangeText={handleChange('username')}
                onBlur={handleBlur('username')}
                error={touched.username && errors.username ? errors.username : undefined}
                autoCapitalize="none"
                autoCorrect={false}
              />

              <FormInput
                label="Email"
                placeholder="Enter your email"
                value={values.email}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                error={touched.email && errors.email ? errors.email : undefined}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />

              <View style={styles.passwordSection}>
                <FormInput
                  label="Password"
                  placeholder="Enter your password"
                  value={values.password}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  error={touched.password && errors.password ? errors.password : undefined}
                  isPassword
                />
                <Text
                  style={styles.forgotPasswordText}
                  onPress={() => Alert.alert('Info', 'Forgot password functionality would be implemented here')}
                >
                  Forgot Password?
                </Text>
              </View>

              <View style={styles.buttonContainer}>
                <FormButton
                  title="Sign In"
                  onPress={handleSubmit}
                  loading={isLoading}
                  disabled={!isValid || !dirty}
                  containerStyle={styles.loginButton}
                />
              </View>
            </View>
          )}
        </Formik>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Don't have an account?{' '}
            <Text
              style={styles.linkText}
              onPress={() => Alert.alert('Info', 'Sign up functionality would be implemented here')}
            >
              Sign Up
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  form: {
    marginBottom: 32,
  },
  passwordSection: {
    marginBottom: 24,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
    textAlign: 'right',
    marginTop: 8,
    marginBottom: 8,
  },
  buttonContainer: {
    marginTop: 16,
  },
  loginButton: {
    marginBottom: 16,
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
  },
  footerText: {
    fontSize: 16,
    color: '#666',
  },
  linkText: {
    color: '#007AFF',
    fontWeight: '600',
  },
});
