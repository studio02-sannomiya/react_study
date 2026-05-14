/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { Button } from '@mui/material';

export default function MaterialBasic() {
    const font = css`
    text-transform: none;
    font-size: 1.5rem;
  `;

    return (
        <>
            <Button variant="text" color="secondary" css={font}>
                テキスト
            </Button>

            <Button variant="contained" css={font}>
                text
            </Button>

            <Button variant="outlined" css={font}>
                アウトラインド
            </Button>
        </>
    );
}