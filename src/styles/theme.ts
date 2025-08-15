import styled from 'styled-components';

export const theme = {
    
} as const;

export default theme;

export const ScrollableContainer = styled.div`
    background: #fff;
    overflow: auto;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* Internet Explorer 10+ */

    &::-webkit-scrollbar {
        display: none; /* WebKit */
    }
`;
