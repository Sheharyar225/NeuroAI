// src/components/Hero.jsx
import React from 'react';
import { Container, Box, Text, Button, Flex, VStack, HStack, Badge, Progress, Icon } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { FiPlay, FiStar, FiUsers, FiZap, FiTrendingUp, FiCpu, FiDatabase, FiShield } from 'react-icons/fi';

const MotionBox = motion(Box);
const MotionText = motion(Text);
const MotionButton = motion(Button);
const MotionFlex = motion(Flex);

export const Hero = () => {
  return (
    <Box position="relative" bgGradient="linear(to-br, gray.50, blue.50)" pt={24} pb={32} overflow="hidden">
      <Container maxW="7xl" position="relative">
        <Flex align="center" minH="90vh" direction={{ base: 'column', lg: 'row' }} gap={12}>
          <MotionBox
            flex={1}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge
              colorScheme="brand"
              px={3}
              py={1}
              borderRadius="full"
              mb={6}
              fontSize="sm"
              fontWeight="semibold"
            >
              🚀 Next Generation AI Platform
            </Badge>

            <MotionText
              fontSize={{ base: '4xl', md: '6xl' }}
              fontWeight="bold"
              lineHeight="1.1"
              mb={6}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Supercharge Your{' '}
              <Text
                as="span"
                bgGradient="linear(to-r, brand.500, brand.600)"
                bgClip="text"
              >
                Business
              </Text>{' '}
              with AI
            </MotionText>

            <MotionText
              fontSize="xl"
              color="gray.600"
              mb={8}
              maxW="lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Transform your workflow with our enterprise-grade AI platform. 
              Automate tasks, generate insights, and scale your business like never before.
            </MotionText>

            <MotionFlex
              gap={4}
              mb={8}
              flexWrap="wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <MotionButton
                size="lg"
                colorScheme="brand"
                bgGradient="linear(to-r, brand.500, brand.600)"
                rightIcon={<FiZap />}
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: '0 20px 40px rgba(14, 165, 233, 0.3)',
                  y: -2
                }}
                whileTap={{ scale: 0.95 }}
              >
                Start Free Trial
              </MotionButton>
              
              <MotionButton
                size="lg"
                variant="outline"
                leftIcon={<FiPlay />}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Watch Demo
              </MotionButton>
            </MotionFlex>

            <MotionFlex
              gap={6}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <HStack>
                <Flex align="center" gap={1}>
                  <FiStar fill="gold" color="gold" />
                  <Text fontWeight="semibold">4.9/5</Text>
                </Flex>
                <Text color="gray.600">Rating</Text>
              </HStack>
              
              <HStack>
                <FiUsers />
                <Text fontWeight="semibold">10K+</Text>
                <Text color="gray.600">Users</Text>
              </HStack>
            </MotionFlex>
          </MotionBox>

          {/* Elegant Right Side - Modern AI Dashboard */}
          <MotionBox
            flex={1}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Box
              position="relative"
              bg="white"
              p={8}
              borderRadius="3xl"
              boxShadow="2xl"
              border="1px solid"
              borderColor="gray.200"
              _before={{
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                bgGradient: 'linear(to-r, brand.500, brand.600)',
                borderTopLeftRadius: '3xl',
                borderTopRightRadius: '3xl'
              }}
            >
              {/* Dashboard Header */}
              <Flex justify="space-between" align="center" mb={6}>
                <Text fontWeight="bold" fontSize="lg">AI Dashboard</Text>
                <Badge colorScheme="green" fontSize="xs">Live</Badge>
              </Flex>

              {/* Stats Grid */}
              <Grid templateColumns="repeat(2, 1fr)" gap={4} mb={6}>
                <MotionBox
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <StatCard 
                    icon={FiTrendingUp}
                    label="Accuracy" 
                    value="98.2%" 
                    color="green" 
                  />
                </MotionBox>
                <MotionBox
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <StatCard 
                    icon={FiCpu}
                    label="Processing" 
                    value="124ms" 
                    color="blue" 
                  />
                </MotionBox>
              </Grid>

              {/* Progress Section */}
              <VStack spacing={4} align="start" mb={6}>
                <Text fontSize="sm" fontWeight="medium" color="gray.600">Model Performance</Text>
                {[
                  { label: 'Data Analysis', value: 92, color: 'blue' },
                  { label: 'Pattern Recognition', value: 87, color: 'green' },
                  { label: 'Prediction Accuracy', value: 95, color: 'purple' }
                ].map((item, index) => (
                  <MotionBox
                    key={index}
                    w="full"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                  >
                    <Flex justify="space-between" mb={2}>
                      <Text fontSize="sm">{item.label}</Text>
                      <Text fontSize="sm" fontWeight="semibold" color={`${item.color}.500`}>
                        {item.value}%
                      </Text>
                    </Flex>
                    <Progress 
                      value={item.value} 
                      colorScheme={item.color}
                      borderRadius="full"
                      height="6px"
                      bg="gray.100"
                    />
                  </MotionBox>
                ))}
              </VStack>

              {/* Active Features */}
              <Box>
                <Text fontSize="sm" fontWeight="medium" color="gray.600" mb={3}>
                  Active AI Features
                </Text>
                <VStack spacing={2}>
                  {[
                    { icon: FiDatabase, label: 'Real-time Analytics', status: 'active' },
                    { icon: FiCpu, label: 'Machine Learning', status: 'active' },
                    { icon: FiShield, label: 'Security Scan', status: 'running' }
                  ].map((feature, index) => (
                    <MotionFlex
                      key={index}
                      w="full"
                      align="center"
                      gap={3}
                      p={2}
                      borderRadius="lg"
                      bg="gray.50"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                    >
                      <Icon as={feature.icon} color="brand.500" />
                      <Text fontSize="sm" flex={1}>{feature.label}</Text>
                      <Badge 
                        colorScheme={feature.status === 'active' ? 'green' : 'blue'}
                        size="sm"
                      >
                        {feature.status}
                      </Badge>
                    </MotionFlex>
                  ))}
                </VStack>
              </Box>

              {/* Floating Elements */}
              <MotionBox
                position="absolute"
                top={-3}
                right={-3}
                w={6}
                h={6}
                bg="brand.500"
                borderRadius="full"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </Box>

            {/* Floating Cards */}
            <MotionBox
              position="absolute"
              top={-8}
              right={-8}
              bg="white"
              p={4}
              borderRadius="xl"
              boxShadow="lg"
              border="1px solid"
              borderColor="gray.200"
              initial={{ opacity: 0, y: -20, rotate: -5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 1 }}
            >
              <Flex align="center" gap={2}>
                <Box w={3} h={3} bg="green.500" borderRadius="full" />
                <Text fontSize="sm" fontWeight="medium">AI Active</Text>
              </Flex>
            </MotionBox>

            <MotionBox
              position="absolute"
              bottom={-6}
              right={20}
              bg="white"
              p={3}
              borderRadius="lg"
              boxShadow="md"
              border="1px solid"
              borderColor="gray.200"
              initial={{ opacity: 0, y: 20, rotate: 5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 1.2 }}
            >
              <Text fontSize="xs" color="gray.600">+45% Efficiency</Text>
            </MotionBox>
          </MotionBox>
        </Flex>
      </Container>

      {/* Animated background elements */}
      <MotionBox
        position="absolute"
        top="20%"
        left="10%"
        w="300px"
        h="300px"
        bg="brand.100"
        borderRadius="full"
        filter="blur(40px)"
        opacity={0.3}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <MotionBox
        position="absolute"
        bottom="20%"
        right="10%"
        w="200px"
        h="200px"
        bg="brand.200"
        borderRadius="full"
        filter="blur(30px)"
        opacity={0.4}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.4, 0.2, 0.4],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
    </Box>
  );
};

// Additional components
const Grid = ({ children, ...props }) => (
  <Box display="grid" {...props}>
    {children}
  </Box>
);

const StatCard = ({ icon, label, value, color }) => (
  <Box
    p={3}
    bg={`${color}.50`}
    borderRadius="lg"
    border="1px solid"
    borderColor={`${color}.100`}
  >
    <Flex align="center" gap={2} mb={1}>
      <Icon as={icon} color={`${color}.500`} w={4} h={4} />
      <Text fontSize="xs" color="gray.600">{label}</Text>
    </Flex>
    <Text fontSize="lg" fontWeight="bold" color={`${color}.600`}>
      {value}
    </Text>
  </Box>
);