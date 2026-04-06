import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useGitHubUser } from '../hooks/useGitHubUser';

const GitHubUserScreen = () => {
    const { user, loading, error } = useGitHubUser(1);

    if (loading) return <ActivityIndicator size="large" color="orange" />;
    if (error) return <Text style={{ color: 'red' }}>{error}</Text>;

    return (
        <View style={{ padding: 20, marginTop: 50 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Name: {user?.login}</Text>
            <Text>ID: {user?.id}</Text>
            <Text>Public Repos: {user?.public_repos}</Text>
        </View>
    );
};

export default GitHubUserScreen;