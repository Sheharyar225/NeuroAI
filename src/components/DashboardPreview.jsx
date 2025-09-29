// src/components/DashboardPreview.jsx
import React from 'react';
import { Container, Box, Text, VStack, HStack, Progress, Badge, Flex,Grid } from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);
const MotionFlex = motion(Flex);

export const DashboardPreview = () => {
  return (
    <Box py={20} bg="gray.50">
      <Container maxW="7xl">
        <VStack spacing={2} mb={12} textAlign="center">
          <Text fontSize="sm" color="brand.500" fontWeight="semibold">LIVE DEMO</Text>
          <Text fontSize="4xl" fontWeight="bold">See It In Action</Text>
          <Text fontSize="lg" color="gray.600" maxW="2xl">
            Experience our powerful dashboard with real-time data and AI insights
          </Text>
        </VStack>

        <MotionBox
          bg="white"
          borderRadius="3xl"
          p={8}
          boxShadow="2xl"
          border="1px solid"
          borderColor="gray.200"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Dashboard Header */}
          <Flex justify="space-between" align="center" mb={8}>
            <Text fontSize="2xl" fontWeight="bold">AI Analytics Dashboard</Text>
            <Badge colorScheme="green" fontSize="sm" px={3} py={1}>Live</Badge>
          </Flex>

          {/* Stats Grid */}
          <MotionGrid
            templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }}
            gap={6}
            mb={8}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
          >
            {[
              { label: 'Accuracy', value: '98.2%', color: 'green' },
              { label: 'Response Time', value: '124ms', color: 'blue' },
              { label: 'Uptime', value: '99.99%', color: 'purple' },
              { label: 'Active Users', value: '2,847', color: 'orange' }
            ].map((stat, index) => (
              <MotionBox
                key={index}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1 }
                }}
              >
                <StatCard {...stat} />
              </MotionBox>
            ))}
          </MotionGrid>

          {/* Progress Bars */}
          <VStack spacing={4} mb={8}>
            {[
              { label: 'Data Processing', value: 85, color: 'blue' },
              { label: 'Model Training', value: 60, color: 'green' },
              { label: 'API Requests', value: 92, color: 'purple' }
            ].map((item, index) => (
              <MotionBox
                key={index}
                w="full"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Flex justify="space-between" mb={2}>
                  <Text fontSize="sm" fontWeight="medium">{item.label}</Text>
                  <Text fontSize="sm" color="gray.600">{item.value}%</Text>
                </Flex>
                <Progress 
                  value={item.value} 
                  colorScheme={item.color}
                  borderRadius="full"
                  height="8px"
                />
              </MotionBox>
            ))}
          </VStack>

          {/* Live Activity */}
          <Box>
            <Text fontWeight="bold" mb={4}>Live Activity</Text>
            <VStack spacing={3} align="start">
              {[
                'AI model updated with new training data',
                'Real-time prediction serving active',
                'Security scan completed successfully',
                'Performance optimization in progress'
              ].map((activity, index) => (
                <MotionFlex
                  key={index}
                  w="full"
                  align="center"
                  gap={3}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Box w={2} h={2} bg="green.500" borderRadius="full" />
                  <Text fontSize="sm" color="gray.600">{activity}</Text>
                </MotionFlex>
              ))}
            </VStack>
          </Box>
        </MotionBox>
      </Container>
    </Box>
  );
};

const MotionGrid = motion(Grid);

const StatCard = ({ label, value, color }) => (
  <Box
    p={4}
    bg="white"
    borderRadius="xl"
    border="1px solid"
    borderColor="gray.200"
    textAlign="center"
  >
    <Text fontSize="2xl" fontWeight="bold" color={`${color}.500`}>{value}</Text>
    <Text fontSize="sm" color="gray.600">{label}</Text>
  </Box>
);