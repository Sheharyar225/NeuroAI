// src/components/Integration.jsx
import React from 'react';
import { Container, Grid, Box, Text, VStack, HStack, Icon, Flex } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { 
  FiGithub, 
  FiSlack, 
  FiDatabase, 
  FiCloud,
  FiCode,
  FiShield
} from 'react-icons/fi';

const MotionBox = motion(Box);

const integrations = [
  { icon: FiGithub, name: 'GitHub', description: 'Version control and CI/CD' },
  { icon: FiSlack, name: 'Slack', description: 'Team communication and alerts' },
  { icon: FiDatabase, name: 'Database', description: 'SQL & NoSQL integration' },
  { icon: FiCloud, name: 'Cloud', description: 'AWS, GCP, Azure support' },
  { icon: FiCode, name: 'API', description: 'REST & GraphQL endpoints' },
  { icon: FiShield, name: 'Security', description: 'OAuth2 & API keys' }
];

export const Integration = () => {
  return (
    <Box py={20} bg="gray.50">
      <Container maxW="7xl">
        <VStack spacing={2} mb={12} textAlign="center">
          <Text fontSize="sm" color="brand.500" fontWeight="semibold">SEAMLESS INTEGRATION</Text>
          <Text fontSize="4xl" fontWeight="bold">Works With Your Stack</Text>
          <Text fontSize="lg" color="gray.600" maxW="2xl">
            Easy integration with your existing tools and workflows
          </Text>
        </VStack>

        <Grid
          templateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(6, 1fr)' }}
          gap={8}
        >
          {integrations.map((integration, index) => (
            <MotionBox
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <IntegrationCard {...integration} />
            </MotionBox>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

const IntegrationCard = ({ icon, name, description }) => (
  <MotionBox
    p={6}
    bg="white"
    borderRadius="xl"
    border="1px solid"
    borderColor="gray.200"
    textAlign="center"
    whileHover={{ 
      scale: 1.05,
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
    }}
    transition={{ duration: 0.3 }}
  >
    <VStack spacing={3}>
      <Flex
        w={12}
        h={12}
        bg="brand.50"
        borderRadius="lg"
        align="center"
        justify="center"
      >
        <Icon as={icon} w={6} h={6} color="brand.500" />
      </Flex>
      
      <Text fontWeight="bold" fontSize="sm">{name}</Text>
      <Text fontSize="xs" color="gray.600">{description}</Text>
    </VStack>
  </MotionBox>
);